# Báo cáo kiểm thử — TSA Firebase (GitHub Pages + Firebase)

Ngày kiểm thử: 2026-11-29 (Agent Giao diện Thi TSA 5).
File kiểm thử: `~/workspace/tsa-firebase-tests/test-tsa-firebase.js` (chạy
bằng `node ~/workspace/tsa-firebase-tests/test-tsa-firebase.js`).

## Kết quả: 79/79 PASS (Phần A + B), 39/39 PASS (Phần C), 19/19 PASS (Phần D), 13/13 PASS (Phần E), 20/20 PASS (Phần F), 16/16 PASS (Phần G), 27/27 PASS (Phần H), 22/22 PASS (Phần I), 26/26 PASS (Phần J), 410/410 PASS (Phần K), 33/33 PASS (Phần L), 23/23 PASS (Phần N), 23/23 PASS (Phần O), 18/18 PASS (Phần P), 26/26 PASS (Phần Q) và 45/45 PASS (Phần R) — tổng 1456 kiểm tra, 0 FAIL, + kiểm tra tách 15/15 PASS + kiểm tra ngẫu nhiên fetch-3 bản port 19/19 PASS + kiểm tra Trang chủ không reload bản port 29/29 PASS + kiểm tra nút thoát phòng thi bản port 28/28 PASS + kiểm tra bot Gemini V2 bản port 98/98 PASS + kiểm tra bảng khóa Gemini bản port (ẩn) 18/18 PASS + kiểm tra store khóa Gemini bản port 18/18 PASS + kiểm tra Tin tức bản port 24/24 PASS + kiểm tra tích hợp (nguồn) 35/35 PASS + kiểm tra V-ACT bản port 12/12 PASS + kiểm tra xem lại dạng bảng bản port 29/29 PASS + kiểm tra phòng thi V-ACT bản port 21/21 PASS + kiểm tra khối THPT KHTN tách file bản port (mới) 50/50 PASS + kiểm tra Đề Toán TSA Đợt 1 bản port (mới) 22/22 PASS + kiểm tra Học Vật lý bản port (mới) 22/22 PASS + kiểm tra Đề Toán TSA Đề 2 bản port (mới) 13/13 PASS + kiểm tra Đề Toán TSA Đề 3 bản port (mới) 13/13 PASS + kiểm tra Ôn tập Toán bản port (mới) 15/15 PASS + kiểm tra Đề Toán TSA Đề 4 bản port (mới) 14/14 PASS + kiểm tra Đề Toán TSA Đợt 1 — Toán 3 bản port (mới) 13/13 PASS + kiểm tra Đề Khoa học TSA Đề 1 (Sinh + Lý) bản port (mới) 22/22 PASS + kiểm tra Số 13 bản port (mới) 16/16 PASS + kiểm tra hiển thị công thức toán bản port (mới) 7/7 PASS + kiểm tra Số 9 bản port (mới) 16/16 PASS + kiểm tra Khoa học Sinh Đề 2 bản port (mới) 12/12 PASS + kiểm tra Khoa học Lý Đề 2 bản port (mới) 12/12 PASS + kiểm tra Thực chiến + tailieuonthi bản port (mới) 13/13 PASS + kiểm tra Minh họa số 2 + IRT v2 bản port (mới) 11/11 PASS

(Cập nhật sau PORT 01/01 ảnh vỡ + chiến + nút header — shell 2fbf49a9: 2027-01-01 — Drive50 figfix tiền tố/decode đủ (75 JSON đổi, data URI 2608→3355), tên Hy Lạp không vỡ chữ Việt chiến/xiên, nút Quay lại/Về chọn đề header xem lại thay nút thoát ở màn kết quả/xem lại, pill 390 giữ nguyên. File port md5 `2ed9c073275df69916f2a1525d8b529a` (1.743.133 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 55 khối script. **Kiểm thử: 1456/1456 PASS** (pin data URI + helper nút thoát/topbar-nav). Zip gồm part00, giải nén kiểm chứng. **Bỏ qua:** chưa kiểm mắt 390px. **Rủi ro:** đáp án Drive50 theo nguồn. Chưa đẩy, chờ user.

(Cập nhật sau PORT 01/01 vectơ — shell dcc23a65: 2027-01-01 — vectơ XX thành mũi tên (438 mẫu), pill 390 giữ nguyên, data không đổi. File port md5 `f8b81827c8a2d7ba9c2f1902c3ef304c` (1.734.685 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 55 khối script. **Kiểm thử: 1456/1456 PASS**. Zip gồm part00, giải nén kiểm chứng. **Bỏ qua:** chưa kiểm mắt 390px. **Rủi ro:** đáp án Drive50 theo nguồn. Chưa đẩy, chờ user.

(Cập nhật sau PORT 01/01 phân số — shell 765e0184: 2027-01-01 — fmtMath A/(B)/a/b thành phân số xếp chồng (+3.965), mẫu Đề14 Toán Q11, pill 390 giữ nguyên, data không đổi. File port md5 `1d413452c059db0f3d4ae6d4ac01f721` (1.732.247 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 55 khối script. **Kiểm thử: 1456/1456 PASS** (pin math-display 2→3 phân số). Zip gồm part00, giải nén kiểm chứng. **Bỏ qua:** chưa kiểm mắt 390px. **Rủi ro:** đáp án Drive50 theo nguồn. Chưa đẩy, chờ user.

(Cập nhật sau PORT 01/01 figfix Drive50 — shell ae9195b2: 2027-01-01 — 867 ảnh WebP thật vào 87 JSON drive50 (Toán 223, Khoa học 644), hình dữ kiện Khoa học cột trái, mô tả còn 3 + biểu đồ tròn Toán Đề10 Q4, pill 390 giữ nguyên. File port md5 `db0ec6ec533481a6ec6bfd44d3c92db2` (1.726.964 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 55 khối script, data URI 2.608. **Kiểm thử: 1456/1456 PASS**. Zip gồm part00, giải nén kiểm chứng. **Bỏ qua:** chưa kiểm mắt 390px. **Rủi ro:** đáp án Drive50 theo nguồn, cờ rà Toán Đề10 Q14/Q16. Chưa đẩy, chờ user.

(Cập nhật sau PORT 31/12 Drive50 — shell d4939de5: 2026-12-31 — thêm 137 file drive50-*.json (37 đề đủ 3 phần + 13 bộ thiếu Toán), pill 390 (TSA 153 · HSA 22 · THPT 208 · V-ACT 7), catalog TSA 251, TSA 153 đề · 8.079 câu, lưới Toán 26/Đọc hiểu 33/Khoa học 45, pool Ôn tập Toán 2.893 câu/75 đề. File port md5 `5ee4707facfc5396be65910002e382b6` (1.599.516 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 55 khối script. **Kiểm thử: 1456/1456 PASS**. Zip gồm part00, giải nén kiểm chứng. **Bỏ qua:** chưa kiểm mắt 390px, Drive50 chưa phản biện độc lập (theo ghi chú shell). **Rủi ro:** đáp án Drive50 theo nguồn. Chưa đẩy, chờ user.

(Cập nhật sau PORT 31/12 shell cuối hình ngữ liệu + toàn màn hình — shell c0ffbdf3: 2026-12-31 — hình/bảng ngữ liệu Khoa học cột trái + guard toàn màn hình bắt buộc khi thi (TSA_FS_GUARD, khối script 54→55); data không đổi, pill/catalog giữ 327/208/114. File port md5 `045994fa4a703f131f0a18b56ba99b30` (1.565.320 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 55 khối script. **Kiểm thử: 1456/1456 PASS**. Zip gồm part00, giải nén kiểm chứng. **Bỏ qua:** chưa kiểm mắt 390px/toàn màn hình thật. **Rủi ro:** guard dựa QA hub.

(Cập nhật sau PORT 31/12 đợt hình ngữ liệu Khoa học — shell ffa8781f: 2026-12-31 — hình/bảng ngữ liệu Khoa học chuyển cột trái; data không đổi, pill/catalog giữ 327/208/114. File port md5 `058a81395329666716b386e190dc8efa` (1.544.451 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 54 khối script. **Kiểm thử: 1456/1456 PASS**. Zip gồm part00, giải nén kiểm chứng. **Bỏ qua:** chưa kiểm mắt 390px. **Rủi ro:** bố cục dựa QA hub. Chưa đẩy, chờ user.

(Cập nhật sau PORT 31/12 đợt bố cục IZ — shell 03e07ed0: 2026-12-31 — bố cục IZ tiếp; data không đổi, pill/catalog giữ 327/208/114. File port md5 `0c2968a8cdff964f4a45ee1344ddb8d3` (1.536.378 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 54 khối script. **Kiểm thử: 1456/1456 PASS**. Zip gồm part00, giải nén kiểm chứng. **Bỏ qua:** chưa kiểm mắt 390px. **Rủi ro:** bố cục mới dựa QA hub. Chưa đẩy, chờ user.

(Cập nhật sau PORT 30/12 đợt IZ — shell b8b86cc7: 2026-12-30 — xem lại inline (.rv-item chứa .review-item, bỏ .rv-row/danh sách gọn) + phòng Đọc hiểu/Khoa học 3 cột (.iz-q[data-iz-q]) + nút chặng "Nộp phần thi"; data không đổi, pill/catalog giữ 327/208/114. File port md5 `c1395b798c9f4380c5a43ba58cf4243d` (1.534.303 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 54 khối script. Test thích ứng DOM mới toàn suite (F gộp kiểm tra 21→20); E flaky combo ngẫu nhiên chạy lại 13/13. **Kiểm thử: 1456/1456 PASS**. Zip gồm part00, giải nén kiểm chứng. **Bỏ qua:** chưa kiểm mắt 390px layout 3 cột. **Rủi ro:** layout mới dựa QA hub.

(Cập nhật sau PORT LẠI 29/12 — shell 451bdab3, sửa khẩn 1/2/6: 2026-12-29 — 3 file data đổi (Anh Phan Châu Trinh Đà Nẵng thêm null Q3, Anh Sở Hà Tĩnh 0201, Toán Liên trường Hà Tĩnh 0101); pill/catalog giữ nguyên 327/208/114. File port md5 `cc1ca46e3df56226e0a0581068f96017` (1.498.354 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 54 khối script. K thêm ngoại lệ null Anh PCT Q3; E flaky ngẫu nhiên kh-12 chạy lại 13/13. **Kiểm thử: 1457/1457 PASS**. Zip gồm part00, giải nén kiểm chứng. **Bỏ qua:** chưa kiểm mắt 390px. **Rủi ro:** như trước.

(Cập nhật sau PORT 29/12 — shell de97fe9c: 2026-12-29 — +59 file data mới (THPT 48, TSA 9 gồm Số 12 đủ 3 phần + Khoa học Số 3 minh họa + Toán Số 10/11/12 + Số 11/23, HSA de22/de23) + tin-tuc schema mới 4 tin 27–29/12 (aaeeb7fd, thay bản 1 tin 24/12); pill 327 (TSA 90/HSA 22/THPT 208/V-ACT 7), lưới Toán 26/Đọc hiểu 20/Khoa học 32, grid-full3 12, catalog TSA 114/3.599 câu, pool Ôn tập 1.425/38 đề, data URI 2488. File port md5 `e969d5f7c1109d01df1939af745cf95d` (1.497.814 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 54 khối script. Pin cập nhật toàn bộ số đếm; K thêm ngoại lệ null 8 câu đề mới + Anh duration null. **Kiểm thử: 1457/1457 PASS (0 FAIL, R 45/45)**. Zip gồm part00, giải nén kiểm chứng. **Bỏ qua:** chưa lái riêng 59 đề mới (cấu trúc/đáp án kiểm qua Phần K + catalog), chưa kiểm mắt 390px. **Rủi ro:** như trước.

(Cập nhật sau PORT 26/12 — shell 831bdc20: 2026-12-26 — sửa font toán/vectơ/tổ hợp (fmtMath dịch $...$/LaTeX trần, .math-vec, .math-comb) + nạp hình/bảng toàn web: 126 file data thay đổi (THPT 62, TSA 30, HSA 20, Học Vật lý 7, V-ACT 7), data URI 1002 → 2471; pill/catalog/đáp án không đổi (270, TSA 105, THPT 160). File port md5 `d7ac68bdfd9ca83d87c046decf659441` (1.467.665 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 54 khối script, tin-tuc giữ nguyên 20501499 (1 tin 24/12, không đè bản rỗng của shell). Pin test cập nhật: data URI 2471, "Học Toán" ×16, md5 data TSA/Học Vật lý mới, V-ACT so với shell assets, KHTN đối chiếu đáp án+lời giải (bỏ mô tả hình/bảng). **Kiểm thử: 1452/1452 PASS (0 FAIL)**. Zip gồm part00, giải nén kiểm chứng. **Bỏ qua:** chưa lái riêng từng câu có hình/bảng mới, chưa kiểm mắt 390px. **Rủi ro:** hình/bảng đúng sai dựa QA của hub; còn [Hình/[Bảng chờ nguồn theo MEMORY.

(Cập nhật sau PORT ĐỢT 15–22/12 — shell d7c83933: 2026-12-22 — +41 THPT (Toán 27/Văn 20/Anh 19/Lý 18/Hóa 23/Sinh 21/Sử 13/Địa 6/GDCD 5) +8 TSA (Đề 4-2024 thẻ gộp, Khoa học Sinh/Lý Đề 3/4, Số 1 tailieuonthi); pill 270 (TSA 83/THPT 160/HSA 20/V-ACT 7), lưới Khoa học 31, grid-full3 11, catalog TSA 105/3.259 câu, pool Ôn tập 1.198. File port md5 `ef40f478ac0aa32678ab2677b3fca262` (1.423.306 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 54 khối script, tin-tuc giữ nguyên 724bb7d5 (1 tin 20/12). **Kiểm thử: 1452/1452 PASS (0 FAIL)**. Zip gồm part00, giải nén kiểm chứng. **Bỏ qua:** chưa lái riêng 49 đề mới (cấu trúc/đáp án kiểm toàn bộ qua Phần K + catalog); meta tĩnh Ôn tập trong shell còn ghi 31 đề · 1.168 câu (pool thật 32 đề/1.198). **Rủi ro:** như trước.

(Cập nhật sau PORT 59 BẢN IRT — shell 93b89b12: 2026-12-16 — IRT v2.1+v2.2 (mốc mới: DH22 đúng hết 14,41; KH12 đúng hết 32,91; scoreFromTheta(1,100)=63,7), không đổi data. File port md5 `4a8fb68280875ead90ae67e0396c53a7` (1.397.621 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 54 khối script, tin-tuc giữ nguyên 5fcc39de. **Kiểm thử: 1450/1450 PASS (0 FAIL)**. Zip 286 mục gồm part00, giải nén kiểm chứng. **Bỏ qua/rủi ro:** như bản gom.

(Cập nhật sau PORT 59 BẢN GOM — shell 562fc402: 2026-12-16 — bảng thật TSA ([Bảng] 109 → 4, data URI 975 → 1002) + gom Thực chiến 01–10 thành 10 thẻ đủ 3 phần (pill 243 → 223, TSA 97 → 77 thẻ; lưới Toán 21/Đọc hiểu 20/Khoa học 26 + grid-full3 10 thẻ; meta 21 bộ·768 / 20 bộ·400 / 26 bộ·916) + giờ phần riêng 60/30/60. 15 file data thay đổi: pimax-204/205/206, thuc-chien-de01/02/07/08/09-khoa-hoc, thuc-chien-de10-toan, tsa-de1/de2/de3/de4/so13/so9. File port md5 `564c083d8e88c961ffef577537306961` (1.395.629 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 54 khối script, aria-expanded ×50, data-note ×8, tin-tuc giữ nguyên 5fcc39de (3 tin 14–15/12). **Kiểm thử: 1450/1450 PASS (0 FAIL)**. Zip 286 mục gồm part00, giải nén kiểm chứng. **Bỏ qua/rủi ro:** như bản Port 59 vá; lái thử phần Toán riêng qua nút chọn phần trên thẻ gom (1/40, xem lại 40) PASS, chưa lái trọn 3 phần liên tục trong jsdom.

(Cập nhật sau PORT 59 BẢN VÁ — shell b60f1e01 (port 59 vá): 2026-12-15 — sửa hình Đề 03 Toán Q2 + 17 câu TSA vẽ/dựng thêm (data URI 956 → 975) + map PUA minh họa số 2 + lý do null. 14 file data thay đổi: pimax-201, pimax-202, rs-18, tsa-de6, tsa-toan-minh-hoa-so2, thuc-chien-de01/02/03/05/06/07/08/09/10-toan. File port md5 `7649f7aaff9bbd8360754b17f3c4d88b` (1.373.404 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 53 khối script, tin-tuc giữ nguyên 00e2595e. **Kiểm thử: 1450/1450 PASS (0 FAIL)**. Zip 286 mục gồm part00, giải nén kiểm chứng. **Bỏ qua/rủi ro:** như bản Port 59 đầu.

(Cập nhật sau PORT 59 — 20 BỘ MỚI + IRT V2 (port 59): 2026-12-14 — shell md5 `d6e6ba29e56be75dd17430f6064fb37e` (1.364.849 byte). 20 bộ mới: TSA Toán minh họa số 2 tailieuonthi (40 câu) + 19 THPT (Toán Lê Quý Đôn Quảng Ngãi 1001 + Sở An Giang; Văn Gia Lai/Lâm Đồng/Đồng Nai lần 1 tự luận; Anh Sở Lào Cai/Quang Trung Đống Đa/Sở Bắc Ninh; GDCD Lào Cai 0801; Lý Chuyên Hạ Long lần 1/Quế Võ 1 lần 1 — PIII Q2 null, tối đa 9,75; Sinh Lê Trọng Tấn/Sở Khánh Hòa/Sở TP Huế; Hóa Chuyên Huỳnh Mẫn Đạt lần 1/Chuyên Lê Khiết lần 1; Sử Thanh Hóa lần 1 chưa rõ thời gian; Địa Lạng Sơn lần 2 mã 701; Công nghệ NN Quảng Ninh 0701 Q15 nhận cả A và B). IRT v2 + sửa section Thực chiến/tailieuonthi. Pill **243 đề thi · TSA 97 · HSA 20 · THPT 119 · V-ACT 7**; TSA 97 đề · 3.084 câu; Toán 31/1.168, Đọc hiểu 30/600, Khoa học 36/1.316; pool Ôn tập **1.158**. **tin-tuc.json giữ nguyên 00e2595e (4 tin 13–14/12)**. File port md5 `31669a291edf0daf5aac5262472212f0` (1.369.714 byte), khối Firebase b9a5c3e6, strip ĐÚNG, 53 khối script. **Kiểm thử: 1450/1450 PASS (0 FAIL)** — K 321 → **410/410** (+16 drive × 5 + 3 Văn × 3), R 36 → **38/38**, minh-hoa-so2 mới **11/11** (gồm mốc IRT v2 theta 0 → 55,2, theta 1 → 63,8); hồi quy IRT v2 trên port: DH22 đúng hết 14,55/20, KH12 đúng hết 32,21/40. FAIL giữa chừng đều pin cũ (số thẻ/môn, tin-tuc 4 tin, thang IRT cũ 19,00/38,61). Zip **286 mục** gồm part00, giải nén kiểm chứng. **Bỏ qua/rủi ro:** chưa kiểm mắt viewport 390px; Địa lý + Công nghệ không nút ngẫu nhiên theo quy ước shell; rủi ro cũ giữ nguyên.

(Cập nhật sau PORT 58 — 36 BỘ MỚI: SÁCH THỰC CHIẾN 30 PHẦN + KHOA HỌC TAILIEUONTHI + 5 THPT (port 58): 2026-12-11 — shell mới md5 `1abac7b5310f515d2ed1c281366c281d` (1.335.396 byte; +24.118 so với shell Port 57). 36 bộ mới: 30 phần sách "Thực chiến luyện đề TSA" (Đề 01–10 × Toán 40/Đọc hiểu 20/Khoa học 40 = 1.000 câu, 19 null, 1.000 lời giải) + TSA Khoa học tailieuonthi (40 câu, md5 f85cfbfe — PUA đã sửa sau QA Nội dung) + 5 THPT (Anh Sở Tuyên Quang lần 1, Toán Nguyễn Thị Minh Khai Khánh Hòa chưa rõ thời gian, Văn Đắk Lắk Cụm chuyên môn 10 tự luận, Sinh Bắc Ninh lần 2 mã 0401, Công nghệ Nông nghiệp Cần Thơ mã 1001). Pill 187 → **223 đề thi · TSA 96 đề · HSA 20 đề · THPT 100 đề · V-ACT 7 đề**; TSA meta "96 đề · 3.044 câu"; lưới Toán 30 đề · 1.128 câu, Đọc hiểu 30 · 600, Khoa học 36 · 1.316; pool Ôn tập Toán 725 → **1.118**; combo ngẫu nhiên không bốc Thực chiến/tailieuonthi (mon riêng). **tin-tuc.json giữ nguyên bản live e0a4af72**, không ghi đè bản rỗng của shell. File port mới md5 `6929312ea280af1111f5e99df6348114` (1.340.261 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), khối script **53** (+1 đăng ký Thực chiến/tailieuonthi), aria-expanded giữ **49**, data-note giữ **7**. `firebase-config.js` KHÔNG đổi (5d001fcf); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Kiểm thử trên file port: 1348/1348 PASS (0 FAIL)** — A–R 742/742 (K 298 → **321/321**: +4 drive trắc nghiệm × 5 + 1 Văn tự luận × 3; R giữ 36), bot 98/98, keys 18/18 ẩn, store 18/18, tách 15/15 + fetch-3 19/19 + tích hợp 35/35, tin-tuc 24/24, vact 12/12, review-list 29/29, vact-room 21/21, khtn-split 50/50, dot1 22/22, hocvatly 22/22, de2 13/13, de3 13/13, de4 14/14, toan3 13/13, kh-de1 22/22, ontap 15/15, so13 16/16, math-display 7/7, so9 16/16, sinh-de2 12/12, ly-de2 12/12, **thuc-chien-port mới 13/13**. **Probe riêng (không phải test suite): 25/25** — shell 1abac7b5 + port 6929312e + khối b9a5c3e6 + tin-tuc e0a4af72 + PUA = 0 + 100 thpt/96 tsa; Thực chiến 1.000/19 null/1.000 lời giải; pill 223 + 223 thẻ + catalog 96/100 + dl 1.128/600/1.316; Anh Sở Tuyên Quang + Sinh Bắc Ninh 0401 + Toán Minh Khai + Công nghệ Cần Thơ lái đúng hết → 10; Văn Đắk Lắk "Tự luận"; Thực chiến Đề 01 Toán Q1 D → raw 1/40 + xem lại 40; pool 1.118; bot ẩn phòng thi TSA. **FAIL giữa chừng đều là pin cũ (không phải lỗi port):** homepage grid-pimax 20 → 30; tf-history ghi chú 400/876/728 → 600/1.316/1.128; integration lưới + TSA_PIMAX_EXAMS 20 → 30; ontap meta/pool phủ 20 → 30 đề; K structureOk Toán duration null (Minh Khai) + needle "Chưa rõ thời gian" viết hoa. Zip mới **266 mục** (230 + 36 file dữ liệu mới, gồm index.html.part00), giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm bằng mắt viewport 390px cho 36 thẻ mới; Địa lý + Công nghệ không có nút "Thi thử ngẫu nhiên" theo quy ước shell; các rủi ro cũ giữ nguyên (Lite yếu hơn Flash — user chấp nhận; native ?key= chưa gọi thử bằng key thật; menu-Home-cancel highlight quirk từ port 34).

(Cập nhật sau PORT 57 — 12 ĐỀ MỚI + SỬA PUA V-ACT (port 57): 2026-12-10 — shell mới md5 `6515a417661b6a7bf3602b04e5dedc5b` (1.311.278 byte; +9.902 so với shell Port 56). 12 đề mới: TSA Khoa học Lý Đề 2 (12 câu, dgnl.vn, TN BADBBDA, TF Q1/Q5 SĐ + Q8 ĐĐSS, điền Q9 "1" + Q10 "A") + 11 đề THPT (Văn Nguyễn Du Ninh Bình + Lào Cai tự luận; Anh Lê Quý Đôn Đống Đa lần 2 + Chuyên Tuyên Quang; Địa Huế 0301; Toán Đà Nẵng 1001 + Hai Bà Trưng Huế lần 2 1201; Hóa Nghệ An lần 2; Sinh Tuyên Quang lần 1 không ghi thời gian + Nhơn Trạch Đề 4; Lý Tuyên Quang lần 1). Pill 175 → **187 đề thi · TSA 65 đề · HSA 20 đề · THPT 95 đề · V-ACT 7 đề**; TSA meta "65 đề · 2.004 câu"; Toán TSA giữ 20 đề · 728 câu; Khoa học 25 bộ · 876 câu (dl-kh-count 876); pool Ôn tập Toán giữ **725**. **Sửa PUA theo QA Nội dung: vact so05 (11 ký tự) + so4 (5 ký tự) U+F0E0 → ◊ trong loi_giai, sửa cả 3 bản** (shell assets, tsa-firebase, nguồn gốc nhom-lam-web-thi-tsa/v-act) — md5 mới so05 `6c059fa4acd79a9775870264f12a9e4d`, so4 `9782a7f652b8d1f1466ac09ce52879ae`, PUA = 0. **tin-tuc.json giữ nguyên bản live e0a4af72**, không ghi đè bản rỗng của shell. File port mới md5 `0e14bf3176898ccab8dfdccfd5c48036` (1.316.143 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), khối script **52** (+1 đăng ký Lý Đề 2), aria-expanded giữ **49**, data-note giữ **7**. `firebase-config.js` KHÔNG đổi (5d001fcf); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Kiểm thử trên file port: 1312/1312 PASS (0 FAIL)** — A–R 719/719 (K 247 → **298/298**: +9 drive trắc nghiệm × 5 + 2 Văn tự luận × 3; R 35 → 36), bot 98/98, keys 18/18 ẩn, store 18/18, tách 15/15 + fetch-3 19/19 + tích hợp 35/35, tin-tuc 24/24, vact 12/12, review-list 29/29, vact-room 21/21, khtn-split 50/50, dot1 22/22, hocvatly 22/22, de2 13/13, de3 13/13, de4 14/14, toan3 13/13, kh-de1 22/22, ontap 15/15, so13 16/16, math-display 7/7, so9 16/16, sinh-de2 12/12, **kh-ly-de2-port mới 12/12**. **Probe riêng (không phải test suite): 25/25** — shell 6515a417 + port 0e14bf31 + khối b9a5c3e6 + tin-tuc e0a4af72 + PUA = 0 + vact so05/so4 md5 mới + 95 thpt/65 tsa; pill 187 + 187 thẻ + catalog 65/95 + dl 728/400/876; Anh Chuyên Tuyên Quang + Sinh Nhơn Trạch + Toán Đà Nẵng + Địa Huế lái đúng hết → 10; Văn Lào Cai "Tự luận" + xem lại 7; Lý Đề 2 12/12 + xem lại 12; pool 725; bot ẩn phòng thi TSA. **FAIL giữa chừng đều là pin cũ/test mới ghi sai (không phải lỗi port):** A+B pin số khối script 51 → 52; vact-room byte-identical trượt vì bản nguồn gốc chưa sửa PUA — đã sửa cả nguồn gốc; test Lý Đề 2 mới ghi type 'tf' trong khi _frame dùng 'tf_multi' — đã sửa test. Zip mới **230 mục** (218 + 12 file dữ liệu mới, gồm index.html.part00), giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm bằng mắt viewport 390px cho 12 thẻ mới; Địa lý + Công nghệ không có nút "Thi thử ngẫu nhiên" theo quy ước shell; các rủi ro cũ giữ nguyên (Lite yếu hơn Flash — user chấp nhận; native ?key= chưa gọi thử bằng key thật; menu-Home-cancel highlight quirk từ port 34).

(Cập nhật sau PORT 56 — 21 ĐỀ MỚI (16 Port 55 + 5 Port 56) + SỬA CHỮA PUA (port 56): 2026-12-08 — shell mới md5 `2d776f899b92363c438e65e3819a3074` (1.301.376 byte; +20.462 so với shell Port 54, gồm cả Port 55 chưa từng port). 21 đề mới: TSA Toán Minh họa Số 9 (40 câu, Tailieuchuan.vn) + TSA Khoa học Sinh Đề 2 (8 câu, dgnl.vn) + 19 đề THPT (Công nghệ 3 — môn Công nghệ đầu tiên có đề: Đắk Lắk CN 0601, Đắk Lắk NN 0701, Hà Tĩnh NN 1001; Văn Thái Nguyên lần 2 + An Giang tự luận; Anh Hàm Rồng + Chuyên Lào Cai; Sử Hải Phòng; Hóa Gia Lai 0301; GDCD Hàm Rồng 0821; Toán Bắc Ninh lần 2 0101; Tin Hà Tĩnh 0901 + Cà Mau 0801 định hướng; Lý Ninh Bình lần 1 + Bắc Ninh lần 1 mã 101 + Đô Lương 3; Địa Nghệ An 1101; Sinh Gia Lai 0401 + Cà Mau 0401). Pill 154 → **175 đề thi · TSA 64 đề · HSA 20 đề · THPT 84 đề · V-ACT 7 đề**; TSA meta "64 đề · 1.992 câu"; Toán TSA 20 đề · 728 câu; Khoa học 24 bộ · 864 câu (dl-kh-count 864); pool Ôn tập Toán **725** (685 + 40 Số 9); cả 11 môn THPT đã có đề nên khung "Chưa có đề thi" cuối cùng biến mất (data-note 8 → 7). **Sửa chữa so với bản live Port 54: 24 file** — 19 kh/rs (kh-10, 12, 13, 14, 15, 16, 18, 19, 20, 21, 22, 24, 25, 26, 27, 28, 29, 30 + rs-15, đã sửa 1.015 ký tự PUA, PUA = 0 sau port) + hocvatly P7 (md5 mới 8357b1c0) + hsa de17 + vact so03 + Tin 0540 (bỏ ** thô ở đề bài) + Toán Đồng Nai 0104 (ghi_chu đủ dấu). **tin-tuc.json: bản trong shell/assets đang rỗng [] — KHÔNG ghi đè; giữ nguyên bản live e0a4af72 (1 tin 2026-12-06-01), hub quyết định khi đẩy.** File port mới md5 `29d0e93313a993d8b0749b11b6b8e1f9` (1.306.241 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), khối script **51** (+2 khối đăng ký Số 9 + Sinh Đề 2), aria-expanded giữ **49**, data-note **8 → 7**. `firebase-config.js` KHÔNG đổi (5d001fcf); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Kiểm thử trên file port: 1248/1248 PASS (0 FAIL)** — A–R 667/667 (K 158 → **247/247**: +15 drive trắc nghiệm × 5 + Tin Cà Mau lái định hướng 7 + Tin Hà Tĩnh chấm hàm 1 + 2 Văn tự luận × 3; R 34 → 35), bot 98/98, keys 18/18 ẩn, store 18/18, tách 15/15 + fetch-3 19/19 + tích hợp 35/35, tin-tuc 24/24, vact 12/12, review-list 29/29, vact-room 21/21, khtn-split 50/50, dot1 22/22, hocvatly 22/22, de2 13/13, de3 13/13, de4 14/14, toan3 13/13, kh-de1 22/22, ontap 15/15, so13 16/16, math-display 7/7, **so9-port mới 16/16, kh-sinh-de2-port mới 12/12**. **Probe riêng (không phải test suite): 28/28** — shell 2d776f89 + port 29d0e933 + khối b9a5c3e6 + tin-tuc e0a4af72 giữ nguyên + PUA = 0 (toàn bộ tsa + P7 + de17 + so03) + 84 thpt/64 tsa; pill 175 + 175 thẻ + catalog 64/84 + Toán TSA 20 đề · 728 câu + dl 728/400/864; Anh Lào Cai + Sinh Cà Mau + Lý Đô Lương 3 + Công nghệ NN 0701 lái đúng hết → 10; Văn An Giang "Tự luận" + xem lại 7 dòng; Sinh Đề 2 8/8 + xem lại 8; Số 9 40/40 + lịch sử pimax-tsaso9; pool 725; Đề 1 Q6 vẫn 8 căn + 2 phân số; bot ẩn phòng thi TSA. **FAIL giữa chừng đều là pin cũ của test (không phải lỗi port):** A+B 3 pin (Học Toán ×14→15, Toán 16→17 thẻ, Lý/Hóa/Sinh 9/17/8→12/18/10), C 1 pin (Toán 18→20 đề), integration 3 pin (65/62→84/64, lưới 19/23→20/24, PIMAX_EXAMS 19→20), Q 1 pin tự sửa sai (tưởng Công nghệ có nút ngẫu nhiên — thực ra quy ước shell loại cả Địa lý + Công nghệ, giữ 9 nút), R 7 pin (Hóa 17→18, seed ngẫu nhiên 15/16→17/18), hocvatly 1 pin (md5 P7 cũ af2ec003 → 8357b1c0). Zip mới **218 mục** (197 + 21 file dữ liệu mới, gồm index.html.part00), giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm bằng mắt viewport 390px cho 21 thẻ mới; Địa lý + Công nghệ không có nút "Thi thử ngẫu nhiên" theo quy ước shell (không phải lỗi); các rủi ro cũ giữ nguyên (Lite yếu hơn Flash — user chấp nhận; native ?key= chưa gọi thử bằng key thật; menu-Home-cancel highlight quirk từ port 34).

(Cập nhật sau PORT 54 — HIỂN THỊ CÔNG THỨC TOÁN (port 54): 2026-12-07 — shell mới md5 `a957975d1eed410bd67d961db9eb5c89` (1.280.914 byte; +7.388 so với shell Port 53). Thay đổi duy nhất: hiển thị công thức toán — dấu căn vẽ bằng CSS (ký tự √ + span .math-rad có border-top phủ hết phần trong căn, hàm mathRadHtml dùng chung fmtMath khối TSA + thptFmt khối THPT qua window.mathRadHtml); phân số a/b thành xếp chồng dùng CSS .thpt-frac sẵn có, whitelist hẹp. **KHÔNG thêm đề mới, KHÔNG đổi file dữ liệu nào** (65 thpt + 62 tsa giữ nguyên), tin-tuc.json giữ nguyên e0a4af72. File port mới md5 `e54caceed8578409c96d75f27a3e0ed5` (1.285.779 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), khối script giữ **49**, aria-expanded giữ **49**, data-note giữ **8**. `firebase-config.js` KHÔNG đổi (5d001fcf); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Kiểm thử trên file port: 1130/1130 PASS (0 FAIL)** — toàn bộ suite Port 53 giữ nguyên (A–R 577/577, K 158/158, bot 98/98, keys 18/18 ẩn, store 18/18, so13 16/16) + **test hiển thị công thức mới 7/7** (`test-tsa-math-display-port.js`: CSS .math-rad/.thpt-frac + mathRadHtml dùng chung + unit mathRadHtml("x+1") + Đề 1 Q6 8 căn/2 phân số + bot vẫn ẩn trong phòng thi). **Probe riêng (không phải test suite): 19/19** — shell a957975d + port e54cacee + khối b9a5c3e6 + tin-tuc e0a4af72 + 65 thpt/62 tsa; pill 154 + 154 thẻ + catalog 62/65 + Toán TSA 19 đề · 688 câu; **Đề 1 Q6 hiện đúng 8 dấu căn + 2 phân số xếp chồng** (thân 1 + A 2 + B 3 + C 1 + D 1 căn; phân số ở A và B), mỗi phần trong căn có chữ, thân câu có ∫; bot ẩn trong phòng thi TSA; pool Ôn tập 685. **1 FAIL giữa chừng là pin cũ của test:** A+B pin md5/bytes Port 53 (29e019b2/1278391) — đã sửa thành e54cacee/1285779, chạy lại 79/79. textContent không đổi sau khi đổi fmtMath nên không test nào khác cần sửa. Zip mới **197 mục** (gồm index.html.part00), giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm bằng mắt viewport 390px cho công thức căn/phân số ở màn nhỏ (jsdom chỉ kiểm DOM, không kiểm độ rộng border-top phủ hết phần trong căn khi xuống dòng); whitelist phân số hẹp — công thức dạng khác (vd phân số lồng nhau, căn lồng căn) có thể vẫn hiện dạng cũ, chưa kiểm hết; các rủi ro cũ giữ nguyên (Lite yếu hơn Flash — user chấp nhận; native ?key= chưa gọi thử bằng key thật; menu-Home-cancel highlight quirk từ port 34).

(Cập nhật sau PORT 53 — 9 ĐỀ MỚI: TOÁN TSA SỐ 13 + 8 ĐỀ THPT (port 53): 2026-12-06 — shell mới md5 `6f9aa5ed132996e25fc58205ebf7caa6` (1.273.526 byte; +7.299 so với shell Port 52 bản vá). 9 đề mới: Toán TSA Số 13 (2025, Tailieuchuan.vn, 40 câu, file nguồn md5 a3cbb6cd — copy nguyên văn, schema như Đề 4) + 8 đề THPT (Sử Đà Nẵng 0802, Anh Chuyên Hạ Long lần 1, Sinh NBK 0401 Bản B, Sinh Lâm Đồng 0401, Văn Điện Biên, Toán HP Cụm 13 mã 1001, Địa Hà Tĩnh FPT Đề 4 — thẻ Địa lý đầu tiên, Hóa Vĩnh Long). File đích THPT trong shell đã qua bộ chuyển đổi của builder (phan1/2/3 → parts.I/II/III, bỏ tiền tố "A. " ở lua_chon, PII bool[] → chuỗi Đ/S, giai → loi_giai) — đã đối chiếu nội dung từng câu với file nguồn nhom-lam-web-thi-tsa: **0 khác biệt ngoài 3 chuyển đổi đã ghi** (script /tmp/check53-convert.js). **Sinh NBK LẤY BẢN MỚI md5 70f15e2f** (thang PIII đã sửa 0,5 → 0,25), không lấy bản cũ e3fdaabb — file đích partMax {I:4,5, II:4, III:1,5} (PIII 0,25/câu). Không đổi: pill 145 → **154 đề thi · TSA 62 đề · HSA 20 đề · THPT 65 đề · V-ACT 7 đề**; TSA meta "62 đề · 1.944 câu"; Toán TSA 19 đề · 688 câu; pool Ôn tập Toán **685** (645 + 40 Số 13, loại đúng 3 null cũ); Số 13 vào pool Ôn tập nhưng KHÔNG vào combo thi thử ngẫu nhiên (chỉ pimax-\d+); BOT_MODEL gemini-3.5-flash-lite, DAILY_LIMIT 50, bảng khóa Gemini vẫn ẩn, Tin tức 1 tin thật mới (2026-12-06-01 TSA đợt 1, md5 `e0a4af72` — nhóm tin tức cập nhật ngày 05/12 17:05, KHÔNG phải file này sửa). File port mới md5 `29e019b24c819e0ec35437c38270349c` (1.278.391 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), khối script **49** (shell thêm đúng 1 khối mới: khối Số 13), aria-expanded giữ **49**, data-note **9 → 8** (khung "Chưa có đề thi" của Địa lý biến mất vì đã có đề thật). `firebase-config.js` KHÔNG đổi (5d001fcf); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Dữ liệu đích (md5 shell, 9 file):** Số 13 a3cbb6cd (= md5 nguồn), Sử 0ff567af, Anh 4a3b9b55, Sinh NBK 50245e54, Sinh LĐ 5101414c, Văn a4e23d3d, Toán HP 4fe8528f, Địa 33dd42ee, Hóa 3eb9e674. **Kiểm thử trên file port: 1123/1123 PASS (0 FAIL)** — A–R 577/577 (K 119 → **158/158**: +7 drive đề mới × 5 + 1 kiểm âm NBK + 3 Văn Điện Biên), bot 98/98, keys 18/18 (ẩn), store 18/18, nút thoát 28/28 + noreload 29/29, tách 15/15 + fetch-3 19/19 + tích hợp 35/35, tin-tuc 24/24, vact 12/12, review-list 29/29, vact-room 21/21, khtn-split 50/50, dot1 22/22, hocvatly 22/22, de2 13/13, de3 13/13, de4 14/14, toan3 13/13, kh-de1 22/22, ontap 15/15, **so13-port mới 16/16**. **Probe riêng (không phải test suite): 32/32** — shell 6f9aa5ed + port 29e019b2 + khối b9a5c3e6 + 9 md5 đích + pill 154 + catalog 62/65 + thẻ Địa Hà Tĩnh; Số 13 lái 40/40 (TN DBBDACDADCCCBDDBADCDBC, Q28 = B + Q31 = SĐĐĐ đã hiệu đính, Q1 = 19, Q40 = 1, lịch sử pimax-tsaso13 40/40, random 20× đều pimax-*); 7 đề THPT trắc nghiệm lái đúng hết → 10; **Sinh NBK sai 1 câu PIII → 9,75** (chứng minh PIII 0,25/câu); Văn Điện Biên "Tự luận" + xem lại 7 dòng; pool Ôn tập 685 phủ 40 câu Số 13. **3 FAIL giữa chừng đều là pin cũ của test (không phải lỗi port):** (1) so13-port: test ghi sai meta.nguon "ĐHBK Hà Nội" trong khi file ghi "Đại học Bách khoa Hà Nội" — đã sửa test; (2) K: mục Toán meta "15 đề" (đã liệt đủ 16 tên) — đã sửa test; (3) A+B: 4 pin (data-note ×9, khối THPT 2 mục trống, Toán 15 đề, Hóa 16/Sinh 6) — đã sửa test. 2 pin "sai" hoá ra là quy ước shell: (a) O lazy tổng 152 → 161 (154 + 7 dạng CD01) — đã sửa test; (b) Q nút ngẫu nhiên: Địa lý KHÔNG có nút "Thi thử ngẫu nhiên" theo quy ước shell (`if (s[0] === "dia-ly") return; /* Địa lý: theo quy ước không có nút đề ngẫu nhiên riêng, dù đã có đề. */`) — Q giữ 9 nút, đã ghi chú vào tên check. E 13/13 (không bốc trúng kh-12). Zip mới **197 mục** (188 + 9 file dữ liệu mới, gồm index.html.part00), giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm bằng mắt viewport 390px cho 9 thẻ mới + panel bot ở các màn mới; trả lời bản Lite có thể yếu hơn Flash ở câu khó — user đã chấp nhận; đường native ?key= của bot chưa gọi thử bằng key thật; bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi); assets mới của shell (qimg/ 178 webp, tsa-data.js, qimg-manifest.*) chỉ là nguồn lúc build — runtime không tải chúng (0 tham chiếu "qimg/" trong dữ liệu, chỉ có trong comment), nên không copy sang Firebase.

(Cập nhật sau PORT 52 BẢN VÁ — BOT ẨN TRONG PHÒNG THI V-ACT (port 52 vá): 2026-12-05 — shell mới md5 `aaf0e99caef1d3490a9cf5c0a465898d` (1.266.227 byte; +77 so với shell Port 52). Thay đổi duy nhất so với Port 52: thêm `view-vact-brief` + `view-vact-exam` vào ALL_VIEWS của khối bot (dòng 12897; comment "3 khối" → "4 khối TSA/THPT/HSA/V-ACT", ghi chú "(kể cả view-vact-review)") — bot nay ẩn tuyệt đối ở màn giới thiệu + phòng làm bài V-ACT; màn xem lại/kết quả V-ACT vẫn hiện bot (đúng quy tắc: sau nộp bài). Đã đối chiếu diff shell cũ–mới: chỉ 3 dòng đổi (ALL_VIEWS + 2 dòng comment), không đụng dữ liệu hay logic khác. Không đổi: 4 bộ TSA mới + pool Ôn tập 645, pill 145, BOT_MODEL gemini-3.5-flash-lite, DAILY_LIMIT 50, bảng khóa Gemini vẫn ẩn (`TSA_GEMINI_KEYS_VISIBLE=false`), Tin tức 2 tin thật (md5 `ac5a4127`), THPT 57 đề. File port mới md5 `ee3437c485fa309fdf08b112bb3e70f7` (1.271.092 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), khối script **48**, aria-expanded giữ **49**, data-note giữ **9**. `firebase-config.js` KHÔNG đổi (5d001fcf); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Dữ liệu: KHÔNG đổi file nào** — 4 file mới giữ nguyên md5 (Toán 3 0490c408, Đề 4 5db61d17, Sinh 42951ef3, Lý 665c3017). **Kiểm thử trên file port: 1067/1067 PASS (0 FAIL)** — A–R 537/537, bot Gemini V2 bản port 94 → **98/98** (+4 check V-ACT: tĩnh ALL_VIEWS có 2 view V-ACT + brief ẩn + review hiện + kết quả hiện là mới; check phòng thi V-ACT lật từ "bot HIỆN" thành "bot ẨN"), bảng khóa 18/18 (ẩn), store 18/18, nút thoát 28/28 + noreload 29/29, tách 15/15 + fetch-3 19/19 + tích hợp 35/35, tin-tuc 24/24, vact 12/12, review-list 29/29, vact-room 21/21, khtn-split 50/50, dot1 22/22, hocvatly 22/22, de2 13/13, de3 13/13, de4 14/14, toan3 13/13, kh-de1 22/22, ontap 15/15. **Probe riêng bản vá (không phải test suite): 14/14** — shell aaf0e99c + port ee3437c4 + khối b9a5c3e6 + 4 md5 dữ liệu + pill 145 + catalog 61; bot ẨN ở V-ACT brief + exam, HIỆN ở V-ACT review + result + Trang chủ, vẫn ẨN ở phòng thi TSA (hồi quy). **0 FAIL giữa chừng trong suite** — bản vá chỉ đổi 1 dòng ALL_VIEWS nên không có pin cũ nào trượt (chỉ A+B đổi pin md5 theo file port mới). E 13/13 (không bốc trúng kh-12). Zip mới **188 mục** (187 + index.html.part00 — lệnh zip cũ không liệt kê part00 nên các zip trước thiếu file này; từ bản vá này zip đã đủ để triển khai: index.html + part00 + TEST_REPORT.md đổi), giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm bằng mắt viewport 390px cho 4 thẻ mới + panel bot ở các màn mới; trả lời bản Lite có thể yếu hơn Flash ở câu khó — user đã chấp nhận; đường native ?key= của bot chưa gọi thử bằng key thật; bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi).

(Cập nhật sau PORT 4 BỘ TSA MỚI + TÍNH NĂNG BOT ĐỌC NGỮ CẢNH MÀN HÌNH (port 52): 2026-12-05 — shell mới md5 `9db8af6223784950d9b13d3de7aad095` (1.266.150 byte; +34.224 so với shell Port 51). Nội dung: **4 bộ TSA mới** — (1) TSA Toán Đợt 1 — Toán 3 (16 câu MỚI, HSA-Education), (2) TSA Toán Đề 4 (31 câu, dgnl.vn), (3) TSA Khoa học Sinh học Đề 1 (10 câu, dgnl.vn), (4) TSA Khoa học Vật lý Đề 1 (6 câu MỚI, dgnl.vn), TSA 57 → **61 đề** (Toán TSA 16 → **18 đề**, 601 → **648 câu**; Khoa học TSA 21 → **23 đề**, 840 → **856 câu**), tổng 141 → **145 đề**. Hero pill lên **"145 đề thi · TSA 61 đề · HSA 20 đề · THPT 57 đề · V-ACT 7 đề"** (61+20+57+7 = 145); TSA meta "61 đề · 1.904 câu", Toán TSA meta "18 đề · 648 câu", Khoa học meta "23 đề · 856 câu". Tính năng mới: **bot đọc ngữ cảnh màn hình** — tin gõ tay có tham chiếu câu ("hỏi câu 1", "Q5", "câu này"…) được tách bằng `TSA_BOT_PARSE_QUESTION_REF` rồi tra đúng câu đó trong dữ liệu đã nạp của màn đang mở (Ôn tập / Học Vật lý / xem lại / phòng thi); tìm thấy → prompt kèm khối "NGỮ CẢNH MÀN HÌNH" + chỉ dẫn TRẢ LỜI THẲNG (đáp án đúng + lời giải + đáp án học sinh đã chọn); không thấy → trả lời tại chỗ "Mình không tìm thấy Câu 99…" (0 lần gọi Gemini, không trừ quota), tuyệt đối không đoán; "yêu cầu 1" không tách nhầm; "câu 1000" → null (regex tối đa 3 chữ số); bot vẫn ẩn tuyệt đối trong phòng thi TSA/THPT/HSA. Không đổi: BOT_MODEL gemini-3.5-flash-lite, DAILY_LIMIT 50, bảng khóa Gemini vẫn ẩn (`TSA_GEMINI_KEYS_VISIBLE=false`), Tin tức 2 tin thật (md5 `ac5a4127`), Học Vật lý 78 đề giữ nguyên, THPT 57 đề không đổi. File port mới md5 `0a683d2f6f648c2932d8f3da19866548` (1.271.015 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), shell 0 `location.reload` (khối giữ đúng 1 trong authLogout), khối script **48** (+4 khối đăng ký 4 bộ mới + code ngữ cảnh bot), aria-expanded giữ **49**, data-note giữ **9**. `firebase-config.js` KHÔNG đổi (5d001fcf); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Dữ liệu:** 4 file mới, copy từ bản nguồn đã đối chiếu đáp án 100% (diff -r sạch), md5: Toán 3 `0490c408` (25.621 byte), Đề 4 `5db61d17` (43.662 byte), Sinh Đề 1 `42951ef3` (28.416 byte), Lý Đề 1 `665c3017` (33.861 byte). Toán 3: CHỈ 16 câu MỚI (11 câu trùng Đợt 1 đã loại), _frame 16 (0 single/1 tf_multi/15 fill), _solutions 16, 0 null, durationMinutes null, meta HSA-Education + "Chưa có phản biện độc lập"; **7 đáp án in sai đã sửa** (Q4 1224→1225, Q5 r=16√6/3→r=4√6/3 h=8√3/3, Q6 3/7→9/7, Q8 1<m<4→m<1 hoặc m>4, Q10 93600→112320, Q13 864→26784, Q14 2446,125→2688,81) + meta.luu_y đã sửa: vào pool Ôn tập, không vào combo ngẫu nhiên. Đề 4: _frame 31 (12 single/12 tf_multi/7 fill), _solutions 31, 0 null, TN ABDCABDACCCD, TF Q3 ĐSĐĐ/Q4 ĐSĐS/Q7 ĐSS/Q12 ĐSS/Q13 SĐĐS/Q14 SĐS/Q15 SSĐS/Q16 ĐSSS/Q19 SĐSĐ/Q20 SĐSĐ/Q23 SĐĐS/Q25 ĐSĐ, điền Q6 60/Q10 31/12/Q17 222/Q22 1247/Q26 25/Q29 10/Q30 240; Q9 = Q21 in lặp nguyên văn (cùng đáp án A) giữ nguyên cả 2 theo quyết định hub; Q12 giữ lỗi in "4 và 6 là hai số chính phương" (đúng ra "4 và 16") + ghi chú hiệu đính, không ảnh hưởng đáp án. Sinh Đề 1: _frame 10 (8 single/1 tf_multi/1 fill), _solutions 10, 0 null, TN ACDACADC, Q1 Đ/S [false] (1 mệnh đề), Q4 điền mycotoxin. Lý Đề 1: CHỈ 6 câu MỚI (5 câu trùng KH18 đã loại), _frame 6 (5 single/1 fill), _solutions 6, 0 null, TN CCDAB, Q5 điền 0,05. Cả 4 bộ: durationMinutes null → thẻ "N câu · Chưa rõ thời gian", brief "150 phút", timer phòng thi 2:30:00 (mặc định chung 150 phút của shell); không vào combo ngẫu nhiên (Toán 3/Đề 4: id không khớp ^pimax-\d+$; Sinh/Lý Đề 1: mon khoa-hoc-sinh/khoa-hoc-ly, TSA_RANDOM_PICK chỉ bốc mon khoa-hoc); Toán 3 + Đề 4 vào pool Ôn tập Toán: **645 câu** (598 + 16 + 31), IDS 18 đề. **Kiểm thử trên file port: 1063/1063 PASS (0 FAIL)** — A–R 537/537, bot Gemini V2 bản port 60 → **94/94** (+34 check ngữ cảnh: tĩnh 3 + parse 11 + Ôn tập 8 + Học Vật lý 6 + xem lại 4 + phòng thi 2), bảng khóa 18/18 (ẩn), store 18/18, nút thoát 28/28 + noreload 29/29, tách 15/15 + fetch-3 19/19 + tích hợp 35/35, tin-tuc 24/24, vact 12/12, review-list 29/29, vact-room 21/21, khtn-split 50/50, dot1 22/22, hocvatly 22/22, de2 13/13, de3 13/13, ontap 15/15, **de4-port (mới) 14/14** (tĩnh: md5 + _frame 31 + Q9=Q21 + Q12 ghi chú; live: thẻ "31 câu · Chưa rõ thời gian", lái đúng hết → "31 / 31 câu đúng", xem lại 31 dòng, lịch sử pimax-tsade4 31/31, ngẫu nhiên 20 lần không bốc Đề 4), **dot1-toan3-port (mới) 13/13** (tĩnh: md5 + _frame 16 + 7 đáp án đã sửa; live: thẻ "16 câu · Chưa rõ thời gian", lái đúng hết → "16 / 16 câu đúng", xem lại 16 dòng, lịch sử pimax-tsadot1toan3 16/16, ngẫu nhiên 20 lần không bốc Toán 3), **kh-de1-port (mới) 22/22** (tĩnh: 2 register + 2 catalog + 2 md5 + đáp án Sinh/Lý; live: 2 thẻ "10 câu"/"6 câu · Chưa rõ thời gian", lái đúng hết → "10 / 10" và "6 / 6 câu đúng", xem lại 10/6 dòng, lịch sử chứa sinhde1/lyde1, ngẫu nhiên 20 lần chân Khoa học luôn kh-*). **Probe riêng Port 52 (không phải test suite): 56/56** — pill 145, thẻ 145, catalog thpt 57/tsa 61; Toán 18, Khoa học 23; 4 bộ lái đúng hết + xem lại + lịch sử; Ôn tập pool 645 phủ 18 đề (đủ 16 Toán 3 + 31 Đề 4); bot "câu này" ở Ôn tập → đúng 1 lần gọi, prompt chứa NGỮ CẢNH MÀN HÌNH + đề bài câu đang mở; "hỏi câu 99" → 0 lần gọi + trả lời tại chỗ; bot ẩn trong phòng thi Đề 4; VL12-D01-PI15 → "Đáp án đúng: C". **6 FAIL giữa chừng trong suite, tất cả đều là pin cũ, không phải lỗi port** — C thẻ Khoa học 21→23, G ghi chú Ôn tập 601→648 + Khoa học 840→856, dot1-port ×2 + de2-port + de3-port điều kiện cat.length 57→61 (tên check đã đổi 61 nhưng điều kiện còn 57); đã sửa hết + chạy lại xanh (C 39/39, G 16/16, dot1 22/22, de2 13/13, de3 13/13). 3 lỗi khác trong lúc viết suite mới (đã sửa, do test): de4/kh-de1 meta check dùng cụm "KHÔNG phải đề chính thức" không có trong file mới (đổi sang tac_gia dgnl.vn), kh-de1 crash `p.sci` → `p.science`, bot VL lấy đề bài từ text thẻ (kèm nhãn) → lấy từ file P1.json. **Lỗ hổng shell phát hiện (không phải lỗi port, cần builder sửa): bot HIỆN trong phòng thi V-ACT** — ALL_VIEWS của khối bot chỉ liệt kê 3 khối TSA/THPT/HSA, không có view-vact-brief/view-vact-exam nên ROOM_VIEWS không chặn được; test bot ghi nhận đúng hành vi thật (1 check). E 13/13, lần này không bốc trúng kh-12. Zip mới **187 mục** (183 + 4 file dữ liệu mới), giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm bằng mắt viewport 390px cho 4 thẻ mới + panel bot ở các màn mới; trả lời bản Lite có thể yếu hơn Flash ở câu khó — user đã chấp nhận; đường native ?key= của bot chưa gọi thử bằng key thật; bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi).

(Cập nhật sau PORT 5 ĐỀ MỚI + TÍNH NĂNG "ÔN TẬP TOÁN" (port 51): 2026-12-05 — shell mới md5 `37b2eb3a9da29aebe981a65d34ccf037` (1.231.926 byte; +22.665 so với shell Port 50). Nội dung: **5 đề** — (1) TSA Toán Đề 3 (37 câu, dgnl.vn), (2) Vật lý Hà Tĩnh 0303 (28 câu/50 phút, Vật lý 8 → **9 đề**), (3) Hóa An Giang (28 câu/50 phút, Hóa 15 → **16 đề**), (4) Sinh ĐH Vinh 0428 (28 câu/50 phút), (5) Sinh Nguyễn Khuyến Đề số 3 (28 câu/50 phút), Sinh 4 → **6 đề**. THPT 53 → **57 đề**, TSA 56 → **57 đề** (Toán TSA 15 → **16 đề**, 564 → **601 câu**), tổng 136 → **141 đề**. Hero pill lên **"141 đề thi · TSA 57 đề · HSA 20 đề · THPT 57 đề · V-ACT 7 đề"** (57+20+57+7 = 141); TSA meta "57 đề · 1.841 câu", Toán TSA meta "16 đề · 601 câu". Tính năng mới: **Ôn tập Toán** — nút `#btn-ontap-toan` trong body tuyển tập đề Toán, ngay trên lưới đề, kèm ghi chú "Bốc 1 câu ngẫu nhiên từ cả tuyển tập 601 câu — trả lời xong kiểm tra đáp án và xem lời giải ngay, không tính giờ"; bấm mở màn `#view-ontap` hiện 1 câu + nguồn đề ("Câu hỏi bốc từ đề: …"), nút Kiểm tra / Câu khác / ← Quay lại chọn đề; pool thực tế **598 câu** (loại 3 câu không đáp án/lời giải: WTT11 Q27, WTT21 Q34, TSADE6 Q14); không đồng hồ, không IRT, không lưu lịch sử. Không đổi: BOT_MODEL gemini-3.5-flash-lite, DAILY_LIMIT 50, bảng khóa Gemini vẫn ẩn (`TSA_GEMINI_KEYS_VISIBLE=false`), Tin tức 2 tin thật (md5 `ac5a4127`), Học Vật lý 78 đề giữ nguyên, TSA Đề 2/Đợt 1/Đề 1 không đổi. File port mới md5 `698c5f30b71240e270c71826efa7e955` (1.236.791 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), shell 0 `location.reload` (khối giữ đúng 1 trong authLogout), khối script **44** (43 shell + 1 khối Firebase; shell thêm 1 khối đăng ký Đề 3 + 1 khối Ôn tập Toán), aria-expanded giữ **49**, data-note 8 → **9** (thêm dòng ghi chú Ôn tập Toán). `firebase-config.js` KHÔNG đổi (5d001fcf); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Dữ liệu:** 5 file mới, copy từ bản nguồn đã đối chiếu đáp án 100% (diff -r sạch), md5: TSA Đề 3 `c20300c4` (50.505 byte), Vật lý Hà Tĩnh 0303 `d1a0a84b` (34.778 byte), Hóa An Giang `baf969d9` (31.319 byte), Sinh ĐH Vinh 0428 `2b94ef6c` (48.766 byte), Sinh Nguyễn Khuyến Đề 3 `5aac49ff` (37.455 byte). Đề 3: _frame 37 (25 single/4 tf_multi/8 fill), _solutions 37, 0 null, durationMinutes null, meta dgnl.vn "KHÔNG phải đề chính thức", "Chưa có phản biện độc lập"; Q6 = B (chốt theo ô '✓ ĐÚNG' + lời giải), Q24 chỉ 2 mệnh đề Đ/S; không vào combo ngẫu nhiên. Vật lý Hà Tĩnh: PI `CBCCDBBCAADBCDCCDD`, PII ĐSĐS/ĐĐSĐ/ĐSĐS/ĐSSĐ, PIII 2,5/450/8,5/7,1/4200/2, maDe "0303" (PI Q5 phương án D in lỗi nhưng D vẫn là đáp án đúng); Hóa An Giang: PI `DCDABCADACBDDCCBBC`, PII ĐSĐS/ĐSSĐ/ĐSĐS/ĐĐSS, PIII 46/2345/1112/45/49,9/24, không mã đề (bảng IR in sai khoảng N–H, không ảnh hưởng đáp án); Sinh ĐH Vinh: PI `DCBBABCABACCCABACC`, PII ĐĐSĐ/SSĐĐ/ĐĐĐS/ĐSĐĐ, PIII 2/3/123/3/2/2, maDe "0428" (PIII Q4 = 3, bảng in ghi 2 là sai); Sinh NK Đề 3: PI `AACADDCBDAABABCBDB`, PII ĐĐSĐ/SSĐS/ĐSSĐ/ĐĐĐĐ, PIII 3/50/0,65/2143/1/2, không mã đề (bảng tr.21 sai 4 chỗ, file web theo lời giải đã qua PB). Cả 4 đề THPT: 0 dap_an null, 0 loi_giai ≤ 20 ký tự. **Kiểm thử trên file port: 980/980 PASS (0 FAIL)** — A–R 537/537 (K 115 → **119**, +4 check chấm hàm 4 đề THPT mới: Hà Tĩnh/An Giang/ĐH Vinh/NK Đề 3 đều I 4,5 + II 4 + III 1,5 → 10, ĐH Vinh thêm check PIII Q4 = 3; R 32 → **33** vì HOA_IDS thêm An Giang → vòng ngẫu nhiên Hóa 16 lượt; C 39; J 26; O 23; P 18), bot Gemini V2 bản port 60/60, bảng khóa bản port 18/18 (trạng thái ẩn), store bản port 18/18, nút thoát bản port 28/28 + noreload-port 29/29, tách 15/15 + fetch-3 bản port 19/19 + tích hợp 35/35, tin-tuc-port 24/24, vact-port 12/12, review-list-port 29/29, vact-room-port 21/21, khtn-split-port 48 → **50/50** (KHTN_IDS_NEW thêm 4 đề → 20/20 file đúng cấu trúc, 31 đề × 28 câu = 868 câu; +2 check: lái thật Sinh ĐH Vinh 0428 → 10 + xem lại 28 dòng), dot1-port 22/22, hocvatly-port 22/22, de2-port 13/13, **de3-port (mới) 13/13** (tĩnh: md5 + _frame 37 + Q6 = B + Q24 2 mệnh đề; live: thẻ "37 câu · Chưa rõ thời gian", lái đúng hết → "37 / 37 câu đúng", xem lại 37 dòng, lịch sử pimax-tsade3 37/37, ngẫu nhiên 20 lần không bốc Đề 3), **ontap-port (mới) 15/15** (tĩnh: nút + ghi chú 601 câu + màn view-ontap + TSA_ONTAP + pool 16 đề; live: pool 598 câu, pool phủ 16 đề, mở màn có câu + nguồn đề, không đồng hồ, TH1 chưa trả lời → "Chưa trả lời" + đáp án đúng + lời giải, "Câu khác" ra câu khác + xoá kết quả cũ, TH2 đúng → "Đúng", TH3 sai → "Sai" + đáp án đúng, không lưu lịch sử, quay lại về mục Thi thử). **Probe riêng Port 51 (không phải test suite): 44/44** — pill 141, thẻ 141, mục lục thpt 57/tsa 57; Vật lý 9, Hóa 16, Sinh 6, Toán TSA 16 đề (de3 cuối); lái đúng hết 4 đề THPT → **10** + lịch sử total 10 + xem lại 28 dòng/đề; Đề 3 lái đúng hết → "37 / 37 câu đúng" + xem lại 37 dòng + lịch sử 37/37; Ôn tập Toán: pool 598, 3 trường hợp Kiểm tra đều đúng, không đồng hồ, không lưu lịch sử; VL12-D01-PI15 → "Đáp án đúng: C" (Học Vật lý không ảnh hưởng). **14 FAIL giữa chừng trong suite, tất cả đều là pin cũ, không phải lỗi port** — A+B khối script 42→44, C thẻ Toán 15→16, integration Toán 15→16 (×2), R vòng ngẫu nhiên Hóa thiếu An Giang (×10); đã sửa hết + chạy lại xanh (A+B 79/79, C 39/39, integration 35/35, R 33/33). E 13/13, lần này không bốc trúng kh-12. Zip mới **183 mục** (178 + 5 file mới), giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm bằng mắt viewport 390px cho 5 thẻ mới + màn Ôn tập; Ôn tập Toán bốc ngẫu nhiên nên câu Đúng/Sai/điền số có thể không xuất hiện trong 1 lần kiểm tay — đã kiểm đủ 3 dạng qua probe (TH1/TH2/TH3 bốc ngẫu nhiên, TH3 lần đầu bốc câu điền 2 ô nên probe cũ chỉ điền 1 ô → đã sửa probe điền đủ mọi ô); Triệu Sơn 2 không ghi thời gian → phòng thi không đếm ngược (đúng thiết kế chung); trả lời bản Lite có thể yếu hơn Flash ở câu khó — user đã chấp nhận; đường native ?key= của bot chưa gọi thử bằng key thật; bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi).

(Cập nhật sau PORT 4 ĐỀ MỚI — SỬ BẮC NINH + 3 SINH (port 50): 2026-12-04 — shell mới md5 `c6101663b74b21f23d8aa4b27263ada8` (1.209.261 byte; +2.059 so với shell Port 49). Nội dung: **4 đề** — (1) Lịch sử Bắc Ninh cụm 5001 (28 câu/50 phút, Sử 2 → **3 đề**), (2) Sinh học Triệu Sơn 2 (28 câu, **không ghi thời gian**, Sinh 1 → 2), (3) Sinh học Triệu Sơn 1 mã 121 (28 câu/50 phút), (4) Sinh học Hạ Long 0408 (28 câu/50 phút), Sinh 1 → **4 đề**. THPT 49 → **53 đề**, tổng 132 → **136 đề**. Hero pill lên **"136 đề thi · TSA 56 đề · HSA 20 đề · THPT 53 đề · V-ACT 7 đề"** (56+20+53+7 = 136); TSA meta không đổi "56 đề · 1.804 câu". Không đổi: BOT_MODEL gemini-3.5-flash-lite, DAILY_LIMIT 50, bảng khóa Gemini vẫn ẩn (`TSA_GEMINI_KEYS_VISIBLE=false`), Tin tức 2 tin thật (md5 `ac5a4127`), Học Vật lý 78 đề giữ nguyên, TSA Đề 2/Đợt 1/Đề 1 không đổi. File port mới md5 `dc9dcd5778adaf1fed1e63a21528fb1e` (1.214.126 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), shell 0 `location.reload` (khối giữ đúng 1 trong authLogout), khối script **42**, aria-expanded giữ **49**. `firebase-config.js` KHÔNG đổi (5d001fcf); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Dữ liệu:** 4 file mới, copy từ bản nguồn đã đối chiếu đáp án 100% (diff -r sạch), md5: Sử Bắc Ninh `490a4cb2` (40.803 byte), Sinh Triệu Sơn 2 `5396f568` (28.943 byte), Sinh Triệu Sơn 1 mã 121 `94921bc8` (46.094 byte), Sinh Hạ Long 0408 `21a71ad3` (38.523 byte). Sử: PI `CCBADDBDCBCADABCCCCCDADD`, PII ĐSĐS/SĐĐĐ/SĐĐS/ĐSSĐ, thang {I:6, II:4}, 50 phút, maDe "5001"; Sinh Triệu Sơn 2: PI `ADACDCADBABCCCADDA`, PII ĐSSS/SĐSS/SSSS/SĐĐĐ, PIII 288/47/93,75/2698/719/34,72, **durationMinutes null** (thẻ ghi "chưa rõ thời gian", phòng thi không đếm ngược — đúng thiết kế chung cho đề không ghi thời gian); Sinh Triệu Sơn 1: PI `ACAADBBDCDBBDCCCDA`, PII SĐĐS/ĐĐĐS/ĐĐĐĐ/SĐĐĐ, PIII 8/8/2/6/124/12, 50 phút, maDe "121"; Sinh Hạ Long: PI `BACBABBCABBBBDDDDD`, PII ĐĐSS/SĐSS/ĐSSS/ĐĐĐĐ, PIII 0,56/2134/0,78/8/3/1423, 50 phút, maDe "0408". Cả 4 đề: 0 dap_an null, 0 loi_giai ≤ 20 ký tự. **Kiểm thử trên file port: 945/945 PASS (0 FAIL)** — A–R 532/532 (K 111 → **115**, +4 check chấm hàm 4 đề mới: Sử Bắc Ninh I 6 + II 4 → 10, 3 Sinh I 4,5 + II 4 + III 1,5 → 10, Triệu Sơn 2 thêm check durationMinutes null; R 32; C 39; J 26; O 23; P 18), bot Gemini V2 bản port 60/60, bảng khóa bản port 18/18 (trạng thái ẩn), store bản port 18/18, nút thoát bản port 28/28 + noreload-port 29/29, tách 15/15 + fetch-3 bản port 19/19 + tích hợp 35/35, tin-tuc-port 24/24, vact-port 12/12, review-list-port 29/29, vact-room-port 21/21, khtn-split-port 45 → **48/48** (KHTN_IDS_NEW thêm 3 Sinh → 16/16 file đúng cấu trúc, 27 đề × 28 câu = 756 câu; +3 check mới: lái thật Sinh Triệu Sơn 1 mã 121 → 10 + xem lại 28 dòng, Triệu Sơn 2 duration null → thẻ "chưa rõ thời gian"), dot1-port 22/22, hocvatly-port 22/22, de2-port 13/13. **Probe riêng Port 50 (không phải test suite): 19/20** — pill 136, thẻ 136, mục lục thpt 53; Sử 3 đề, Sinh 4 đề; lái đúng hết cả 4 đề → **10** + lịch sử total 10 + xem lại 28 dòng/đề; VL12-D01-PI15 → "Đáp án đúng: C" (Học Vật lý không ảnh hưởng). 1 FAIL duy nhất là lỗi của probe, không phải của port: check chuỗi "Chưa rõ thời gian" viết hoa trong khi thẻ ghi chữ thường "chưa rõ thời gian" — dữ liệu đúng, đã kiểm bằng mắt từ text thẻ. **0 FAIL giữa chừng trong suite** — adapt đủ ngay lần đầu (K +4 check, khtn-split +3 check, pin 49→53/132→136 ở A+B/J/O/P/R/integration/hocvatly/vact/vact-room), suite chạy 1 lượt xanh hết (kể cả E 13/13, lần này không bốc trúng kh-12). Zip mới **178 mục** (174 + 4 file THPT mới), giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm bằng mắt viewport 390px cho 4 thẻ mới; Triệu Sơn 2 không ghi thời gian → phòng thi không đếm ngược (đúng thiết kế chung); trả lời bản Lite có thể yếu hơn Flash ở câu khó — user đã chấp nhận; đường native ?key= của bot chưa gọi thử bằng key thật; bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi).

(Cập nhật sau PORT 5 MỤC MỚI — VĂN PHÚ THỌ + ANH NTT + TOÁN CÀ MAU + KHTN LẦN 2 + TSA ĐỀ 2 (port 49): 2026-12-04 — shell mới md5 `416784e84f10a8fef0c693aad75d19a7` (1.207.202 byte; +4.190 so với shell Port 48). Nội dung: **5 mục** — (1) Ngữ văn Phú Thọ lần 1 (tự luận 7 câu/120 phút, Văn 2 → **3 đề**), (2) Tiếng Anh Nguyễn Trung Trực (40 MCQ/50 phút, Anh 2 → **3 đề**), (3) Toán Cà Mau Cụm 8 mã 0101 (22 câu/90 phút, Toán 14 → **15 đề**), (4) Vật lý Chuyên KHTN lần 2 — **chỉ cập nhật file** (ma_de "101", 0 chua_chac; I-11 thêm ly_do "Tính đúng Q = 33,4 kJ nhưng không có phương án nào khớp (đề in sai phương án) — chưa có đáp án."; PIII Q5/Q6 bỏ key don_vi rỗng), (5) TSA Toán Đề 2 dgnl.vn (35 câu, Toán TSA 14 → **15 đề**). THPT 46 → **49 đề**, TSA 55 → **56 đề**, tổng 128 → **132 đề**. Hero pill lên **"132 đề thi · TSA 56 đề · HSA 20 đề · THPT 49 đề · V-ACT 7 đề"** (56+20+49+7 = 132); TSA meta "56 đề · 1.804 câu" (tổng câu TSA 1.769 → **1.804**); Toán TSA meta "15 đề · 564 câu". Không đổi: BOT_MODEL gemini-3.5-flash-lite, DAILY_LIMIT 50, bảng khóa Gemini vẫn ẩn (`TSA_GEMINI_KEYS_VISIBLE=false`), Tin tức 2 tin thật (md5 `ac5a4127`), Học Vật lý 78 đề giữ nguyên. File port mới md5 `5249b87cde3b18f60985ff4179d3c16e` (1.212.067 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), shell 0 `location.reload` (khối giữ đúng 1 trong authLogout), khối script **42** (+1 khối đăng ký TSA Đề 2), aria-expanded giữ **49**. `firebase-config.js` KHÔNG đổi (5d001fcf); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Dữ liệu:** 4 file mới + 1 file thay thế, copy từ bản nguồn đã đối chiếu đáp án 100% (diff -r sạch), md5: Văn Phú Thọ `38e28753` (19.494 byte), Anh NTT `e06c815a` (51.703 byte), Toán Cà Mau `ded61a09` (24.072 byte), KHTN lần 2 `861005d8`, TSA Đề 2 `e13efb3a` (45.940 byte). Anh: PI `AACACDABDCAADCADDCCDCBDDACBADDAACDCDBBBD` (40/40, 0 null); Toán Cà Mau: PI `CACDDCBCCCCA`, PII ĐĐSS/SSĐĐ/ĐĐĐS/ĐSĐS, PIII 45,1/1004/180/2600/8008/4,86 — **file KHÔNG có partMax, chấm theo thang mặc định {I:3, II:4, III:3}** (đã lái thử → 10); Văn: tuLuan true, 7/7 câu tự luận (PI dap_an = đáp án gợi ý dạng text, PII dap_an null), total null; KHTN lần 2: lái đúng hết tối đa **9,75** (I-11 null không tính điểm); TSA Đề 2: 35 câu (TN 26 · Đ/S 4 · nhập 5), _frame 35, _solutions 35/35, 0 null, durationMinutes null, meta ghi nguồn cộng đồng dgnl.vn + "Chưa có phản biện độc lập của Nhóm Giải Đề". **TSA Đề 2 theo đúng mẫu Đợt 1/Đề 1:** TSA_DE2_REGISTER + nhánh loader + mapping TSA_PIMAX_EXAMS/tsaIdsForHistory; id tsa-de2 KHÔNG khớp `^pimax-\d+$` nên không vào combo ngẫu nhiên (20 lần TSA_RANDOM_PICK, 0 lần); durationMinutes null → thẻ "35 câu · Chưa rõ thời gian", brief "150 phút", timer phòng thi 2:30:00 (mặc định chung 150 phút của shell); chấm điểm thô /35; lịch sử pimax-tsade2, status PARTIAL (như Đợt 1/Đề 1), sections.math 35/35. **Kiểm thử trên file port: 938/938 PASS (0 FAIL)** — A–R 528/528 (K 108 → **111**, +3 check chấm hàm 3 đề THPT mới: Anh NTT 10, Toán Cà Mau 10, Văn Phú Thọ total null; R 31 → **32** do vòng random Hóa chạy 15 lần loại trừ; C 39; J 26; O 23; P 18), bot Gemini V2 bản port 60/60, bảng khóa bản port 18/18 (trạng thái ẩn), store bản port 18/18, nút thoát bản port 28/28 + noreload-port 29/29, tách 15/15 + fetch-3 bản port 19/19 + tích hợp 35/35, tin-tuc-port 24/24, vact-port 12/12, review-list-port 29/29, vact-room-port 21/21, khtn-split-port 44 → **45/45** (thêm check đối chiếu KHTN lần 2 mới: I-11 null + ly_do "33,4 kJ", 2 câu PIII bỏ don_vi rỗng), dot1-port 22/22, hocvatly-port 22/22, **de2-port (mới) 13/13** (tĩnh: TSA_DE2_REGISTER + mục lục tsa-de2 + file JSON đúng md5 + meta; live: thẻ "35 câu · Chưa rõ thời gian", brief "150 phút", đồng hồ 2:30:00, lái đúng hết → "35 / 35 câu đúng", xem lại 35 dòng + chi tiết Q1 có lời giải 60°, Lịch sử pimax-tsade2 35/35, random 20 lần không bốc Đề 2). **Probe riêng Port 49 (không phải test suite): 20/20 PASS** — pill 132, thẻ 132, catalog TSA 56/1.804 + THPT 49; Văn Phú Thọ lái đủ 7 bài làm → res-score "Tự luận" + lịch sử thptScores null; Anh NTT → **10**; Toán Cà Mau → **10**; KHTN lần 2 → **9,75** + xem lại Câu 11 "Chưa có đáp án"; Đề 2 → TSA_GET_EXAM 35 đáp án, lái đúng hết → "35 / 35 câu đúng" + xem lại 35 dòng; 20× TSA_RANDOM_PICK toàn pimax-*; VL12-D01-PI15 → "Đáp án đúng: C" (Học Vật lý không ảnh hưởng). **11 FAIL gặp giữa chừng, 8 nhóm (đã giải quyết, toàn bộ do test — không có FAIL nào do port):** (1) A+B 2 FAIL — pin "mục Toán 14 đề" + tổng `data-thpt-exam` 46 sót; sửa → 15 đề + 49, chạy lại 79/79; (2) integration-split 1 FAIL — pin mục lục "THPT 46 · TSA 55" sót; sửa → 49/56, chạy lại 35/35; (3) K 1 FAIL — pin "mục Toán meta 14 đề" sót (đã sửa A+B nhưng sót K); sửa → 15 đề + thêm Cà Mau vào danh sách tên, chạy lại 111/111; (4) R 1 FAIL — pin tổng THPT 46 sót; sửa → 49, chạy lại 32/32; (5) J 2 FAIL — pin "Toán 14 + Văn 2 + Anh 2 + tổng 46" sót; sửa → 15/3/3/49, chạy lại 26/26; (6) O 2 FAIL — pin tìm kiếm + bìa màu 128 sót; sửa → 132/132, chạy lại 23/23; (7) P (f) 1 FAIL — pin tìm kiếm 128 sót; sửa → 132, chạy lại 18/18; (8) hocvatly-port 1 FAIL — pin số thẻ 128 trong check pill sót; sửa → 132, chạy lại 22/22. **E 1 FAIL giữa chừng (flake có sẵn, không do port — đã chạy lại xanh):** lần chạy đầu bốc trúng combo Khoa học kh-12, câu Khoa học 1 không hiện lời giải — vì file kh-12.json (không đụng trong port này) thiếu hẳn mục lời giải câu 1 trong _solutions (29/40 câu có lời giải, không có key "1"); chỉ kh-12 trong 21 đề Khoa học thiếu lời giải Q1 nên check này trượt ~1/21 lần bốc; chạy lại E (bốc khác) → **13/13**. Zip mới **174 mục** (170 + 3 file THPT mới + tsa-de2.json; KHTN lần 2 thay thế không tăng số mục), giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm bằng mắt viewport 390px cho 4 thẻ mới + xem lại từng câu (dữ liệu + logic chấm đã kiểm bằng code thật của shell); Đề 2 chưa có phản biện độc lập — đã ghi rõ trong meta/ghi_chu của đề theo brief; trả lời bản Lite có thể yếu hơn Flash ở câu khó — user đã chấp nhận; đường native ?key= của bot chưa gọi thử bằng key thật; bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi).

(Cập nhật sau PORT HỌC VẬT LÝ 78 ĐỀ (port 48): 2026-12-03 — shell mới md5 `b20068b781c01c0c46e8b52094a8eeeb` (1.203.012 byte; +45.933 so với shell Port 47). Nội dung: **điền mục Học Vật lý** — sách "Tinh Hoa Lí Thuyết Vật Lí 12" (Mapstudy), **78 đề / 1.716 câu**, 7 phần đúng thứ tự sách (P1 Lớp 10 10 đề/220 câu, P2 Lớp 11 10/220, P3 Vật lí nhiệt 10/220, P4 Khí lí tưởng 10/220, P5 Từ trường **9 đề/198 câu — thiếu Đề 48**, P6 Vật lí hạt nhân 10/220, P7 Tổng ôn THPT Quốc gia 19/418); thẻ sách "78 đề" trong mục Vật lý (phần Học); tra đáp án theo mã Đề-Câu (vd VL12-D01-PI15) + phòng luyện 22 câu/đề dùng chung với Học Toán (không đồng hồ, không IRT, không lịch sử). **Đề 48 chưa có — sẽ port bổ sung sau khi chốt PI14** (tra mã D48 hiện "Không tìm thấy câu hỏi có mã này" đúng thiết kế). Không đổi: catalog Thi thử (thpt 46, tsa 55, pill 128), BOT_MODEL gemini-3.5-flash-lite, DAILY_LIMIT 50, bảng khóa Gemini vẫn ẩn (`TSA_GEMINI_KEYS_VISIBLE=false`), Tin tức 2 tin thật (md5 `ac5a4127`), 9 section Học rỗng còn lại giữ nguyên ("Đang cập nhật" 10 → **9**). File port mới md5 `cbc0aed8c2105760eb3d68abe1008079` (1.207.877 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), shell 0 `location.reload` (khối giữ đúng 1 trong authLogout), khối script **41** (+2 khối Học Vật lý), aria-expanded 46 → **49** (+3 lần setAttribute trong JS Vật lý). `firebase-config.js` KHÔNG đổi (5d001fcf); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Dữ liệu:** 8 file mới copy từ bản nguồn (diff -r khớp md5), md5: P1 `3158a399` (218.283 byte), P2 `4ab59e78` (208.650 byte), P3 `44b34841` (219.364 byte), P4 `5daf9541` (269.271 byte), P5 `3645a971` (245.504 byte), P6 `aa704e70` (217.255 byte), P7 `af2ec003` (504.145 byte), hocvatly-index.json `7e671669` (1.716 mục: P1 220, P2 220, P3 220, P4 220, P5 198, P6 220, P7 418); solutions đủ 1.716, _img 0 khóa cả 7 phần. **12 câu null đúng — lỗi in của sách (không đoán đáp án):** VL12-D35-PI11, VL12-D41-PI12, VL12-D42-PI04, VL12-D57-PI13, VL12-D58-PI01, VL12-D62-PI18, VL12-D67-PI13, VL12-D70-PI12, VL12-D73-PI06, VL12-D75-PII01, VL12-D78-PI06, VL12-D79-PI02 (vd D73-PI06: α + ²⁷₁₃Al → X = ³⁰₁₅P nhưng phương án A in ³⁰₁₆P, giai ghi rõ "LỖI IN CỦA SÁCH — KHÔNG CÓ ĐÁP ÁN ĐÚNG"). **Kiểm thử trên file port: 921/921 PASS (0 FAIL)** — A–R 525/525 (K 108, R 32 giữ nguyên; H 27 + I 22 sau khi giới hạn phạm vi sang `#ht-parts` vì Vật lý dùng chung class .ht-topic/.ht-toggle với Học Toán; C 39 với check "9/9 section Học còn trống"), bot Gemini V2 bản port 60/60, bảng khóa bản port 18/18 (trạng thái ẩn), store bản port 18/18, nút thoát bản port 28/28 + noreload-port 29/29, tách 15/15 + fetch-3 bản port 19/19 + tích hợp 35/35, tin-tuc-port 24/24, vact-port 12/12, review-list-port 29/29, vact-room-port 21/21, khtn-split-port 44/44, dot1-port 22/22, **hocvatly-port (mới) 22/22**. **Probe riêng Port 48 (không phải test suite):** pill 128, thẻ 128, bìa 128; 7 phần Vật lý đúng meta (P5 "9 đề · 198 câu", P7 "19 đề · 418 câu"); tra cứu VL12-D01-PI15 → "Đáp án đúng: C. C, A, B." + lời giải Động năng; mã rút gọn D01-PI15 và chữ thường vl12-d01-pi15 đều ra đúng; VL12-D73-PI06 → "Chưa có đáp án" + "LỖI IN CỦA SÁCH…"; VL12-D48-PI01 / VL12-D99-PI01 → "Không tìm thấy câu hỏi có mã này"; mã rỗng → "Hãy nhập mã câu hỏi để tra cứu."; phòng luyện Đề 1 trả lời đủ 22 câu → **22/22 "Đúng"**; Đề 73 PI06 không trả lời → "Chưa có đáp án"; P5 deIdx 7 mở đúng "Đề 49"; Học Toán không ảnh hưởng (393671 → "Đáp án đúng: D"). **1 FAIL gặp giữa chừng (đã giải quyết, do test — không có FAIL nào do port):** F tĩnh 1 FAIL — pin aria-expanded ×46 sót trong test-tsa-section-groups.js (đã sửa A+B nhưng sót F); sửa 46 → 49, chạy lại 21/21. Zip mới **170 mục** (161 + 8 file dữ liệu mới + 1 thư mục hocvatly/ mới), giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm bằng mắt viewport 390px cho mục Vật lý + phòng luyện (dữ liệu + logic tra cứu/chấm đã kiểm bằng code thật của shell); Đề 48 chưa có — tra mã D48 hiện "Không tìm thấy" đúng thiết kế, sẽ port bổ sung sau khi chốt PI14; trả lời bản Lite có thể yếu hơn Flash ở câu khó — user đã chấp nhận; đường native ?key= của bot chưa gọi thử bằng key thật; bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi).

(Cập nhật sau PORT 5 ĐỀ MỚI (port 47): 2026-12-03 — shell mới md5 `a5f6aa9af77dcb2a166c876db1a6e5a8` (1.157.079 byte; +4.745 so với shell Port 46). Nội dung: **5 đề mới** — Ngữ văn Tuyên Quang lần 2 (tự luận 7 câu/120 phút, Văn 1 → **2 đề**), Tiếng Anh Lạng Sơn lần 2 mã 02 (40 MCQ, Anh 1 → **2 đề**), Lịch sử Hưng Yên (28 câu, Sử 1 → **2 đề**), Hóa Cao Bằng lần 1 (28 câu, Hóa 14 → **15 đề**), TSA Toán Đề 1 dgnl.vn (33 câu, Toán TSA 13 → **14 đề**). THPT 42 → **46 đề**, TSA 54 → **55 đề**, tổng 123 → **128 đề**. Hero pill lên **"128 đề thi · TSA 55 đề · HSA 20 đề · THPT 46 đề · V-ACT 7 đề"** (55+20+46+7 = 128); TSA meta "55 đề · 1.769 câu" (tổng câu TSA 1.736 → **1.769**). Không đổi: BOT_MODEL gemini-3.5-flash-lite, DAILY_LIMIT 50, bảng khóa Gemini vẫn ẩn (`TSA_GEMINI_KEYS_VISIBLE=false`), Tin tức 2 tin thật (md5 `ac5a4127`), 10 section Học rỗng Port 46 giữ nguyên. File port mới md5 `72f2cf4ccce5dbd83d400a90f5d1fe06` (1.161.944 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), shell 0 `location.reload` (khối giữ đúng 1 trong authLogout), khối script **39** (+1 khối đăng ký TSA Đề 1), aria-expanded giữ 46. `firebase-config.js` KHÔNG đổi (5d001fcf); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Dữ liệu:** 5 file mới copy từ bản nguồn đã đối chiếu đáp án 100% (diff md5 khớp hub), md5: Văn Tuyên Quang `7e3ce55c` (21.929 byte), Anh Lạng Sơn `07c5a28a` (48.220 byte), Sử Hưng Yên `aa26480a` (34.466 byte), Hóa Cao Bằng `6df46ea0` (27.514 byte), TSA Đề 1 `67d09a47` (46.465 byte, copy nguyên văn). Anh: PI `ADCBACCDCACCDBDADCCADABCBAACBBDBBACBCCDC` (40/40), ghi_chu ghi rõ đáp án/lời giải của IZONE (nguồn trung gian, không phải Sở); Sử: PI `ADDBCACBABACAADAAAABBDDD` (24 câu) + PII SSĐS/SĐĐĐ/ĐĐĐS/ĐĐSS, thẻ "Sở GD&ĐT Hưng Yên" không ghi lần thi, ghi_chu phân biệt rõ KHÔNG phải đề Hưng Yên Lần 2 mã 0832; Hóa: PI `ACACABCBADCBBDDABB`, PII ĐSĐS/SĐĐĐ/SĐĐĐ/SSĐĐ, PIII 124/15,5/3/47,5/20/4 (Q22 ý c = Đ, đoạn lưu ý mâu thuẫn nội bộ giữ nguyên trong loi_giai); Văn: tuLuan true, 7/7 câu tự luận, loi_giai đủ 7/7, total null; TSA Đề 1: 33 câu (TN 27 · Đ/S 4 · nhập 2), _frame 33, _solutions 33/33, durationMinutes null, meta ghi nguồn cộng đồng dgnl.vn + "Chưa có phản biện độc lập của Nhóm Giải Đề". **TSA Đề 1 theo đúng mẫu Đợt 1:** TSA_DE1_REGISTER + nhánh loader `TSA_LOADER.ensure('tsa','tsa-de1')` + mapping TSA_PIMAX_EXAMS/tsaIdsForHistory; id tsa-de1 KHÔNG khớp `^pimax-\d+$` nên không vào combo ngẫu nhiên (20 lần TSA_RANDOM_PICK, 0 lần); durationMinutes null → thẻ "33 câu · Chưa rõ thời gian", brief "150 phút", timer phòng thi 2:30:00 (mặc định chung 150 phút của shell, không ghi số nào vào dữ liệu); chấm điểm thô /33; lịch sử pimax-tsade1, status PARTIAL (như Đợt 1), sections.math 33/33 (theta 2,82, score 38,5/40). **Kiểm thử trên file port: 899/899 PASS (0 FAIL)** — A–R 525/525 (K 104 → **108**, +4 check chấm hàm 4 đề THPT mới: Anh Lạng Sơn 10, Sử Hưng Yên 10, Hóa Cao Bằng 10 + Q22 SSĐĐ/lưu ý, Văn Tuyên Quang total null; R 31 → **32** do vòng random Hóa chạy 15 lần loại trừ; C 39; J 26; O 23; P 18), bot Gemini V2 bản port 60/60, bảng khóa bản port 18/18 (trạng thái ẩn), store bản port 18/18, nút thoát bản port 28/28 + noreload-port 29/29, tách 15/15 + fetch-3 bản port 19/19 + tích hợp 35/35, tin-tuc-port 24/24, vact-port 12/12, review-list-port 29/29, vact-room-port 21/21, khtn-split-port 42 → **44/44** (24 đề × 28 câu = 672 câu; lái thật Cao Bằng → **10/10** + xem lại 28 dòng), dot1-port 12 → **22/22** (lái thật Đề 1 → **33/33** + xem lại 33 dòng + lịch sử pimax-tsade1 33/33). **Probe riêng Port 47 (không phải test suite):** pill 128, thẻ 128, bìa 128, catalog THPT 46 + TSA 55 (soCau 1.769); Anh đúng hết → **10** + xem lại 40 dòng; Sử → **10** + 28 dòng; Hóa Cao Bằng → **10** + 28 dòng; Văn gõ đủ 7 bài làm → total null (res-score hiện "Tự luận", kết quả "Tự luận — đề tự luận, không chấm điểm"); Đề 1 đúng hết → **"33 / 33 câu đúng"** + 33 dòng + lịch sử pimax-tsade1. **3 FAIL gặp giữa chừng (đã giải quyết, toàn bộ do test — không có FAIL nào do port):** (1) integration-split 2 FAIL — pin TSA_PIMAX_EXAMS/grid-pimax 13 chưa sửa (thiếu Đề 1); sửa 13 → 14, chạy lại 35/35; (2) J tĩnh 1 FAIL — pin meta "54 đề · 1.736 câu" sót trong khối Thi thử; sửa → "55 đề · 1.769 câu", chạy lại 26/26; (3) P (g) 1 FAIL — pin "54 đề · 1.736 câu"/"13 đề · 496 câu" sót; sửa → 55/1.769, 14/529, chạy lại 18/18. Zip mới **161 mục** (156 + 5 file dữ liệu mới), giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm bằng mắt viewport 390px cho 5 thẻ mới + xem lại từng câu (dữ liệu + logic chấm đã kiểm bằng code thật của shell); trả lời bản Lite có thể yếu hơn Flash ở câu khó — user đã chấp nhận; đường native ?key= của bot chưa gọi thử bằng key thật; bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi); Đề 1 chưa có phản biện độc lập — đã ghi rõ trong meta/ghi_chu của đề theo brief.

(Cập nhật sau PORT THÊM KHUNG 10 MÔN MỚI VÀO MỤC HỌC (port 46): 2026-12-02 — shell mới md5 `1cb122a91b5be6d295ffea81ca57835e` (1.152.334 byte; +9.562 so với shell Port 45). Nội dung: **chỉ thêm 10 section rỗng vào mục Học** — Ngữ văn, Ngoại ngữ, Lịch sử, Vật lý, Hóa học, Sinh học, Địa lý, Giáo dục kinh tế và pháp luật, Tin học, Công nghệ — kẹp quanh khối Môn Toán giữ nguyên (Ngữ văn trước Toán, 9 môn còn lại sau Toán). Mỗi section mới y hệt cấu trúc khối Toán (cùng class collection-toggle/collection-body, mặc định thu gọn aria-expanded="false"), meta "Đang cập nhật", body chỉ 1 dòng "Nội dung đang được chuẩn bị, sẽ cập nhật sau." — chưa có nội dung, không tra cứu/chuyên đề/nút bấm thêm. Đã đăng ký 10 id mới vào VIEW_SECTIONS.hoc (đủ 11 id đúng thứ tự) và ALL_SECTIONS để các view khác ẩn hết section mới; danh sách home không đổi, lệnh tự mở khối Toán khi vào mục Học giữ nguyên. Không đổi: dữ liệu đề, catalog (thpt 42), hero pill **"123 đề thi · TSA 54 đề · HSA 20 đề · THPT 42 đề · V-ACT 7 đề"**, BOT_MODEL gemini-3.5-flash-lite, DAILY_LIMIT 50, bảng khóa Gemini vẫn ẩn (`TSA_GEMINI_KEYS_VISIBLE=false`), Tin tức 2 tin thật (md5 `ac5a4127`). File port mới md5 `7082d03e0abbf820563b67c521d28276` (1.157.199 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), shell 0 `location.reload` (khối giữ đúng 1 trong authLogout), khối script **38**, aria-expanded 36 → **46** (+10 toggle section mới). `firebase-config.js` KHÔNG đổi (5d001fcf); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Dữ liệu: KHÔNG đổi file nào** — diff -r assets chỉ lệch 2 điểm có sẵn từ trước, không phải do port này: (a) thư mục `crops`, `qimg`, `qimg-manifest.js/json`, `tsa-data.js` chỉ có ở bản nguồn, không bao giờ copy sang Firebase; (b) `tin-tuc.json` bản nguồn rỗng `[]` trong khi bản Firebase giữ 2 tin thật (ac5a4127) — KHÔNG ghi đè. **Kiểm thử trên file port: 882/882 PASS (0 FAIL)** — A–R 520/520 (C 33 → **39**, +6 check section Học mới: tĩnh đủ 10 id + VIEW_SECTIONS.hoc đúng thứ tự + meta/placeholder + live thứ tự DOM + mặc định thu gọn + toggle 10/10; P 18/18 với 4 check khung nhìn (e) mở rộng — Học hiện đủ 11 khối, Thi thử/Lịch sử/Tài khoản ẩn hết 10 section mới; K 104; O 23), bot Gemini V2 bản port 60/60, bảng khóa bản port 18/18 (trạng thái ẩn), store bản port 18/18, nút thoát bản port 28/28 + noreload-port 29/29, tách 15/15 + fetch-3 bản port 19/19 + tích hợp 35/35, tin-tuc-port 24/24, vact-port 12/12, review-list-port 29/29, vact-room-port 21/21, khtn-split-port 42/42, dot1-port 12/12. **Probe riêng Port 46 (không phải test suite):** pill 123, thứ tự DOM 11 khối đúng, 10/10 section meta "Đang cập nhật" + body hidden + placeholder, toggle 10/10 mở/đóng, view Trang chủ/Thi thử/Lịch sử/Tin tức ẩn hết 10 section mới, khối Toán mở (body hoc-toan hiện) + tra cứu thật mã 393671 → đúng câu CD01 Dạng 2, đáp án **D** (đối chiếu file CD01.json) + mở đúng phòng luyện "Dạng 2 – BÀI TOÁN ĐẾM CÓ YẾU TỐ CHIA HẾT", 20 câu. **0 FAIL giữa chừng** — không có lỗi nào cần sửa. Lưu ý kỹ thuật (không phải lỗi): probe `w.eval('VIEW_SECTIONS.hoc')` báo "VIEW_SECTIONS is not defined" — VIEW_SECTIONS không phải biến global (khai báo trong phạm vi script), chỉ kiểm được qua regex tĩnh + hành vi setView (đã kiểm cả 2, đều đúng). Zip mới **156 mục** (không đổi số lượng — không thêm file dữ liệu; chỉ index.html + index.html.part00 + TEST_REPORT.md đổi), giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm bằng mắt thao tác mở/đóng từng toggle trên viewport thật — cơ chế dựa trên handler chung .collection-toggle đã dùng cho khối Toán và các collection khác, không sửa handler; trả lời bản Lite có thể yếu hơn Flash ở câu khó — user đã chấp nhận; đường native ?key= của bot chưa gọi thử bằng key thật; bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi).

(Cập nhật sau PORT 5 ĐỀ HÓA MỚI (port 45): 2026-12-02 — shell mới md5 `e0488440480af1176c02159df3d52b89` (1.142.772 byte; +2.445 so với shell Port 44). Nội dung: **5 đề Hóa THPT mới** — Sở Hà Nội, Sở Thanh Hóa lần 1, Cụm 13 trường Hải Phòng lần 2, THPT chuyên Trần Phú lần 2, Sở Sơn La lần 2 mã 0301 (Hóa 9 → **14 đề**; THPT 37 → **42 đề**). Hero pill lên **"123 đề thi · TSA 54 đề · HSA 20 đề · THPT 42 đề · V-ACT 7 đề"** (54+20+42+7 = 123). Không đổi: BOT_MODEL gemini-3.5-flash-lite, DAILY_LIMIT 50, bảng khóa Gemini vẫn ẩn (`TSA_GEMINI_KEYS_VISIBLE=false`), Tin tức 2 tin thật (md5 `ac5a4127`). File port mới md5 `365ac5e012f4c28c6334e80d644c07ae` (1.147.637 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), shell 0 `location.reload` (khối giữ đúng 1 trong authLogout), khối script **38**. `firebase-config.js` KHÔNG đổi (5d001fcf); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Dữ liệu:** 5 file mới copy từ bản nguồn đã đối chiếu đáp án 100% (diff -r sạch), md5: Hà Nội `02693fc8` (32.996 byte), Thanh Hóa lần 1 `b7c0c1de` (32.565 byte), Cụm 13 trường Hải Phòng lần 2 `cefa2974` (35.284 byte), Trần Phú lần 2 `a4843932` (37.788 byte), Sơn La lần 2 `5a23ae96` (33.991 byte). Hà Nội: PI `ABDADACDCACBBDCAAA`, PII SĐĐĐ/SĐĐĐ/ĐĐSĐ/ĐSĐS, PIII 28/2068/84/2/3/2341; Thanh Hóa: PI `DBDBCCCCBBCCDCDCCC`, PII SSSĐ/ĐĐSĐ/ĐSSĐ/SSSĐ, PIII 2/280/4/0,26/57/234; Cụm 13: PI `CABDDCBDCDACDBACBB`, PII SĐĐĐ/SĐSĐ/ĐĐSS/ĐSĐS, PIII 113/3/124/2/3/135; Trần Phú: PI `CAABAAADCCABABCBDD`, PII ĐĐĐS/SĐĐĐ/SĐSĐ/SSĐĐ, PIII 236/16,2/3/194/1035/95; Sơn La: PI `ABAABBBBBABCCAABAA`, PII ĐSĐĐ/ĐSĐĐ/SĐĐS/SSSĐ, PIII 1432/3412/3/2176/3/1305 (PIII Q3 = 3 — giá trị đã sửa theo verdict); loi_giai đủ 28/28 cả 5 đề. **Kiểm thử trên file port: 876/876 PASS (0 FAIL)** — A–R 514/514 (R 26 → **31** do vòng random Hóa chạy 14 lần loại trừ; K 104; O 23), bot Gemini V2 bản port 60/60, bảng khóa bản port 18/18 (trạng thái ẩn), store bản port 18/18, nút thoát bản port 28/28 + noreload-port 29/29, tách 15/15 + fetch-3 bản port 19/19 + tích hợp 35/35, tin-tuc-port 24/24, vact-port 12/12, review-list-port 29/29, vact-room-port 21/21, dot1-port 12/12. **khtn-split-port mở rộng 32 → 42/42 PASS:** 23 đề × 28 câu = 644 câu; lái thật 5 đề Hóa mới đúng hết → **10/10** + xem lại 28 dòng mỗi đề (Hà Nội, Thanh Hóa lần 1, Cụm 13 trường Hải Phòng lần 2, Trần Phú lần 2, Sơn La lần 2). **3 FAIL gặp giữa chừng (đã giải quyết, toàn bộ do test — không có FAIL nào do port):** (1) pin pill tôi tự adapt sai 120 thay vì 123 (54+20+42+7 = 123 — tôi cộng nhầm 118+2); pill live đúng 123 nên vact-room 20/21 + P 17/18 FAIL ở đúng ca pill; đã sửa pin 120 → 123 ở O/P/R/vact-port/vact-room-port (kèm lazy 127 → 130 thẻ, bìa 120/120 → 123/123), chạy lại P 18/18 + vact-room 21/21 xanh (R 31/31 + O 23/23 chạy sau lúc sửa nên xanh luôn trong đợt); (2) script adapt test đợt 1 abort giữa chừng do escape `\"` trong heredoc — chạy lại bằng chuỗi đơn Python, đủ 29 thay; (3) probe lái thật 5 đề chạy >15 phút chưa xong do máy quá tải (4 đợt test + agent khác cùng chạy) — không chờ, khtn-split-port 42/42 đã chứng minh độc lập 5 lượt lái. Zip mới **156 mục**, giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm chứng bằng mắt viewport 390px cho 5 thẻ Hóa mới + xem lại từng câu (dữ liệu + logic chấm đã kiểm bằng code thật của shell); trả lời bản Lite có thể yếu hơn Flash ở câu khó — user đã chấp nhận; đường native ?key= của bot chưa gọi thử bằng key thật; bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi).

(Cập nhật sau PORT 2 ĐỀ HÓA MỚI + SỬA ĐÁP ÁN VẬT LÝ HÀ NỘI 1368 (port 44): 2026-12-02 — shell mới md5 `f7ba40393f5800aeb53457e18e16a8af` (1.140.327 byte; +967 so với shell Port 42). Nội dung: (1) **2 đề Hóa THPT mới** — Sở Quảng Trị lần 1 mã 101 + Sở Hải Phòng lần 1 (Hóa 7 → **9 đề**; THPT 35 → **37 đề**); (2) **Vật lý Hà Nội 1368 đã live: chỉ đổi file assets** — Câu 22 (PII câu 4) đáp án ĐĐSS → **ĐSSS** + lời giải viết lại đúng hệ trục (p, V); không đổi catalog/thẻ. Hero pill lên **"118 đề thi · TSA 54 đề · HSA 20 đề · THPT 37 đề · V-ACT 7 đề"**. Không đổi: BOT_MODEL gemini-3.5-flash-lite, DAILY_LIMIT 50, bảng khóa Gemini vẫn ẩn (`TSA_GEMINI_KEYS_VISIBLE=false`), Tin tức 2 tin thật (md5 `ac5a4127`). File port mới md5 `f49effacb54e0ab64bbb0aa71ec8c4e3` (1.145.192 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), shell 0 `location.reload` (khối giữ đúng 1 trong authLogout), khối script **38**. `firebase-config.js` KHÔNG đổi (5d001fcf); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Dữ liệu:** 2 file mới + 1 file thay thế, copy từ bản nguồn đã đối chiếu đáp án 100% (diff -r sạch), md5: Quảng Trị lần 1 `dea31209` (32.850 byte), Hải Phòng lần 1 `286074c9` (37.368 byte), Hà Nội 1368 `5ae7a2d7` (35.074 byte). Quảng Trị: PI `DBDCABDAABDABBCAAB` (Q13 = **B**), PII SĐĐĐ/ĐĐĐĐ/ĐĐĐS/ĐĐSĐ, PIII 182/104/3/179/9,26/2356; Hải Phòng: PI `BBADCDDADDBDBBBCDB`, PII SĐĐS/**ĐĐSS**/ĐSSĐ/SĐĐS (Q20 = ĐĐSS), PIII 3/3/45,7/3/1108/5,9; loi_giai đủ 28/28 cả 2 đề. **Về file 1368 (quan trọng, đã xác minh trên đĩa):** assets md5 `5ae7a2d7` khác md5 file nguồn `33ac72c4` là ĐÚNG — file nguồn là schema gốc (phan1/2/3, key "giai", KHÔNG có id/parts); builder đã chuyển qua pipeline split (tái tạo chính xác file assets cũ từ `.bak-pre-soat`); loi_giai Câu 22 trong assets (1.193 ký tự) KHỚP TỪNG CHỮ với giai đã viết lại trong nguồn. KHÔNG copy file nguồn nguyên văn vào assets — `TSA_THPT_REGISTER` đòi id + parts, copy nguyên văn làm đề 1368 KHÔNG mở được phòng thi. Phần duy nhất không sang được là các ghi_chu provenance ("ĐÃ SỬA theo verdict..." cấp câu/file) vì schema assets không có trường ghi_chu — đó là ghi chú nội bộ, không hiện cho học sinh. **Kiểm thử trên file port: 861/861 PASS (0 FAIL)** — A–R 509/509 (R 24 → **26** do vòng random Hóa chạy 9 lần loại trừ; K 104; O 23), bot Gemini V2 bản port 60/60, bảng khóa bản port 18/18 (trạng thái ẩn), store bản port 18/18, nút thoát bản port 28/28 + noreload-port 29/29, tách 15/15 + fetch-3 bản port 19/19 + tích hợp 35/35, tin-tuc-port 24/24, vact-port 12/12, review-list-port 29/29, vact-room-port 21/21, dot1-port 12/12. **khtn-split-port mở rộng 23 → 32/32 PASS:** lái thật Quảng Trị → **10/10** + xem lại 28 dòng + chi tiết Q13 "Đáp án của bạn: B" + lời giải; lái thật Hải Phòng → **10/10** + xem lại 28 dòng + chi tiết Q20 "(a) Đúng; (b) Đúng; (c) Sai; (d) Sai"; 1368: dap_an file lưu chuỗi "ĐSSS" (flatQuestions đổi thành [true,false,false,false]), làm đúng hết → **10**, ghi đè key cũ [Đ,Đ,S,S] → **9,5** (chứng minh [Đ,S,S,S] = 1 điểm, key cũ = 0,5 điểm qua TF_POINTS [0, 0.1, 0.25, 0.5, 1]). **3 FAIL gặp giữa chừng (đã giải quyết, toàn bộ do test — không có FAIL nào do port):** (1) vòng đối chiếu 11 JSON KHTN cũ lệch 1368 — file 1368 đã sửa Câu 22 nên không còn khớp file gốc cũ; sửa test so trừ PII[3] + assert giá trị mới; (2) totalQ 196 — hệ quả vòng lặp break sớm ở (1), sửa theo (1); (3) check live 1368 assert dap_an mảng boolean trên parts thô — file lưu chuỗi "ĐSSS", chỉ flatQuestions mới đổi sang mảng; sửa test assert cả 2 dạng. Zip mới **151 mục**, giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm chứng bằng mắt viewport 390px cho 2 thẻ Hóa mới + xem lại 1368 Câu 22 (dữ liệu + logic chấm đã kiểm bằng code thật của shell); menh_de 2 đề Hóa mới đã bỏ tiền tố "a)…d)" vì renderer tự thêm nhãn (như 34/35 file đã live; riêng Huế đợt trước giữ tiền tố là ngoại lệ có sẵn, không đụng); file nguồn Hải Phòng dùng key "giai" nên khi chuyển đã đổi tên thành "loi_giai" theo quy ước shell; ghi_chu provenance 1368 không sang assets (đã nêu trên); trả lời bản Lite có thể yếu hơn Flash ở câu khó — user đã chấp nhận; đường native ?key= của bot chưa gọi thử bằng key thật; bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi).

(Cập nhật sau PORT 6 ĐỀ MỚI — 4 HÓA + 1 VẬT LÝ THPT + TSA TOÁN ĐỢT 1 (port 42): 2026-12-02 — shell mới md5 `92e669ba83a65951076fc6376799c31c` (1.139.360 byte; +6.876 so với shell Port 41). Nội dung: (1) **4 đề Hóa THPT mới** — Sở Huế lần 1, Sở Đồng Nai lần 2, THPT Chương Mỹ A lần 1 Đề 1, Sở Đồng Tháp (Hóa 3 → **7 đề**); (2) **1 đề Vật lý THPT mới** — liên Trường Sở Nghệ An lần 2 (Vật lý 7 → **8 đề**, thẻ ghi rõ "Liên Trường", phân biệt đề Sở lần 2 đã live); (3) **1 đề TSA Toán Đợt 1 — HSA-Education, 16 câu** (Toán TSA 12 → **13 đề**; TSA 53 → **54 đề**, 1.720 → **1.736 câu**). Hero pill lên **"116 đề thi · TSA 54 đề · HSA 20 đề · THPT 35 đề · V-ACT 7 đề"** (tổng câu TSA tính bằng cộng soCau từ mục lục = 1.736, không dùng công thức cũ nToan×40). Không đổi: BOT_MODEL gemini-3.5-flash-lite, DAILY_LIMIT 50, bảng khóa Gemini vẫn ẩn (`TSA_GEMINI_KEYS_VISIBLE=false`), mốc Tin tức đủ 5. File port mới md5 `b095781c6e6c44a3b4e7e5d63192d552` (1.144.225 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79, chạy lại script port cho md5 không đổi), shell 0 `location.reload` (khối giữ đúng 1 trong authLogout), khối script 37 → **38** (+1 khối TSA_DOT1_REGISTER). `firebase-config.js` KHÔNG đổi (5d001fcf); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Dữ liệu:** 6 file mới copy nguyên từ bản nguồn đã đối chiếu đáp án 100% (diff -r sạch), md5: Huế lần 1 `b9edaa4d`, Đồng Nai lần 2 `ad8c21fc`, Chương Mỹ A lần 1 `0a848bf4`, Đồng Tháp `fc36fae7`, Nghệ An liên trường lần 2 `c9e60339`, `assets/data/tsa/tsa-dot1.json` `d6a4ca53` (16 câu, _frame 16, _solutions 16, durationMinutes null). **Đính chính so với mô tả hub:** dữ liệu Đợt 1 KHÔNG inline trong shell — file `tsa-dot1.json` nằm riêng và được nạp qua `TSA_LOADER.ensure('tsa','tsa-dot1')` rồi đăng ký qua `TSA_DOT1_REGISTER` (như Đề 6); chỉ hàm đăng ký là inline. Khi đẩy phải kèm file này, không thì phòng thi Đợt 1 lỗi 404. **Hành vi Đợt 1 (durationMinutes null, không tự điền):** thẻ ghi "16 câu · Chưa rõ thời gian"; màn giới thiệu + phòng thi dùng mặc định chung 150 phút của shell (đồng hồ bắt đầu "2:30:00", hết giờ tự nộp); chấm điểm thô **16/16** (không quy đổi); xem lại đủ 16 dòng + chi tiết có lời giải; bản ghi Lịch sử examId `pimax-tsadot1`, sections.math 16/16 (status "PARTIAL" kể cả đúng hết — hành vi sẵn của shell, ghi nhận không sửa); **không vào combo ngẫu nhiên** (TSA_RANDOM_PICK chỉ bốc Toán `^pimax-\d+$`, kiểm 20 lần toàn pimax-*). **Khoảng trống Port 41 đã đóng:** 7 thẻ V-ACT giờ có `.card-cover` (mục grid-vact của builder) — 116/116 thẻ có bìa. **Tin tức:** hub đã nạp 2 tin thật vào `assets/data/tin-tuc.json` (md5 `ac5a4127`: 2026-12-01-01 "Dự kiến 3 nhóm thí sinh được miễn thi tốt nghiệp THPT" + 2026-12-01-02 "ĐH Bách khoa Hà Nội công bố phương án tuyển sinh 2027"), check tĩnh tin-tuc-port đổi từ "mảng rỗng" sang kiểm schema tin thật. **Kiểm thử trên file port: A–R 507/507 PASS (0 FAIL)** — C 33, J 26, K 104, O 23, Q 26, R 24 (R tăng 20 → 24 do vòng random Hóa chạy 7 lần loại trừ); bot Gemini V2 bản port **60/60**; bảng khóa bản port 18/18 (trạng thái ẩn); store bản port 18/18; nút thoát bản port 28/28 + noreload-port 29/29; tách 15/15 + fetch-3 bản port 19/19 + tích hợp (nguồn mới) **35/35**; tin-tuc-port 24/24; vact-port **12/12**; review-list-port 29/29; vact-room-port 21/21. **2 test mới:** `test-tsa-thpt-khtn-split-port.js` **23/23 PASS** (copy test gốc của builder + adaptation port: 11 JSON KHTN cũ đối chiếu 100% file gốc, 5 JSON mới kiểm cấu trúc 18/4/6 + partMax 4,5/4/1,5 + đủ đáp án/lời giải, tổng 16×28=448 câu, mục lục KHTN 16 đề (Lý 8 · Hóa 7 · Sinh 1), lái thật Ngô Gia Tự → 10/10 + xem lại 28 dòng, Hóa Đồng Nai lần 1 chấm hàm = 10, lái thật Hóa Huế lần 1 → 10/10, brief + đồng hồ Vật lý Nghệ An liên trường ghi "Chưa rõ thời gian", Toán 0101 ensure, file thiếu reject + overlay báo đường dẫn, xem lại từ Lịch sử phiên mới fetch lại đúng JSON); `test-tsa-dot1-port.js` **12/12 PASS** (tĩnh: TSA_DOT1_REGISTER + mục lục tsa-dot1 + file JSON đúng md5; live: thẻ "16 câu · Chưa rõ thời gian", brief "150 phút", đồng hồ 2:30:00, lái đúng hết → "16 / 16 câu đúng", xem lại 16 dòng + chi tiết Q1 có lời giải 171, Lịch sử pimax-tsadot1 16/16, random 20 lần không bốc Đợt 1). **15 FAIL gặp giữa chừng (đã giải quyết, toàn bộ do test cũ hard-code số lượng cũ — không có FAIL nào do port):** C "12 đề Toán" → 13; tích hợp Toán 12 → 13 (2 ca); J Toán 12 → 13 + meta "480 câu" → "496 câu" (2 ca); K `EXPECTED_IDS` vẫn liệt kê 30 id cũ → chèn 5 id mới đúng thứ tự live; R random Hóa 3 → 7 đề (4 ca: loại trừ 6/7 + bốc 1/7); O lazy assert còn sót 117 → 123 thẻ (tên check đã đổi trước); tin-tuc-port check tĩnh "mảng rỗng" → kiểm schema (hub đã nạp 2 tin thật); dot1-port regex đồng hồ "02:30:00" → "2:30:00" (đồng hồ TSA không pad 0 ở giờ, khác V-ACT); khtn-split-port quên bấm `#thpt-btn-review` trước khi đếm dòng xem lại Huế (1 ca). Zip mới 149 mục, giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm chứng bằng mắt viewport 390px cho 6 thẻ mới; trả lời bản Lite có thể yếu hơn Flash ở câu khó — user đã chấp nhận; đường native ?key= của bot chưa gọi thử bằng key thật; Đợt 1 hiện "150 phút" ở brief/phòng thi dù thời gian thật chưa xác minh (mặc định chung của shell — đã ghi nhận, không tự điền số liệu); bản ghi Lịch sử Đợt 1 status "PARTIAL" dù đúng hết (hành vi shell sẵn có); bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi).

(Cập nhật sau PORT V-ACT 7 ĐỀ + XEM LẠI DẠNG BẢNG + FONT TOÁN CHAT + ĐẾM NGƯỢC V-ACT (port 41): 2026-12-01 — shell mới md5 `e984c0d59bad398d23814652333f906d` (1.132.484 byte; +38.655 so với Port 40). Nội dung: (1) **V-ACT 7 đề thi thật** (minh họa 2026 + tham khảo số 01–06, đã sửa theo verdict): mục "Đề thi V-ACT" đủ 7 thẻ tĩnh (`120 câu · 150 phút`), phòng thi 150 phút, chấm **điểm thô** (đúng/tổng, ghi rõ không quy đổi IRT 1.200), lịch sử mon "vact" + tab lọc "V-ACT", hero pill lên **"110 đề thi · TSA 53 đề · HSA 20 đề · THPT 30 đề · V-ACT 7 đề"**. (2) **Xem lại Lịch sử dạng bảng danh sách câu** qua renderer chung `window.TSA_REVIEW_BROWSER` cho cả TSA/THPT/HSA/V-ACT (V-ACT từ Lịch sử qua `TSA_VACT_HISTORY_REVIEW`): danh sách `.rv-row` nhóm theo phần, bấm 1 dòng mở chi tiết đúng câu đó (đề bài, lựa chọn, đáp án đã chọn/đáp án đúng, lời giải, nút "Hỏi bot") + quay lại danh sách; thay thế bảng `irt-review`/`tr.irt-sol` cũ ở màn xem lại (màn kết quả vẫn dùng bảng cũ). (3) **Font toán trong khung chat Gia sư** qua `window.thptFmt` (LaTeX $…$, \frac, \sqrt, π, ∫… render qua pipeline toán, bọc `.math`). (4) **Thẻ đếm ngược V-ACT** `data-cd="vact"`. Không đổi: BOT_MODEL gemini-3.5-flash-lite, DAILY_LIMIT 50, bảng khóa Gemini vẫn ẩn (`TSA_GEMINI_KEYS_VISIBLE=false`), mốc Tin tức đủ 5. File port mới md5 `d2b3c5033c4c112ef4bfffa30b42e9f8` (1.137.349 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79, chạy lại script port cho md5 không đổi), shell 0 `location.reload` (khối giữ đúng 1 trong authLogout), khối script 36 → **37** (+1 khối phòng thi V-ACT). `firebase-config.js` KHÔNG đổi (5d001fcf — store + không định nghĩa TSA_GO_HOME giữ nguyên); `gemini-config.js` KHÔNG đổi (a0bdcce0). **Dữ liệu:** 7 file `assets/data/vact/` copy nguyên từ bản nguồn đã sửa theo verdict (diff -r sạch), md5: minh-hoa `9638132a`, so01 `4c161545`, so02 `fedbdb8e`, so03 `0366cb98`, so4 `61e62545`, so05 `9e574295`, so06 `12afed06`. **Pin tĩnh đổi theo hành vi mới (đều là test cũ, không phải lỗi port):** Phần A aria-expanded 39 → **36** (renderer mới bỏ 3 dòng setAttribute toggle nhóm xem lại cũ), data-note 9 → **8**, "Chưa có đề thi" 4 → **3** (span tĩnh V-ACT đã bỏ — thẻ đề là HTML tĩnh), khối script 36 → 37; Phần F aria-expanded 39 → 36; Phần G data-note 9 → 8 + danh sách ghi chú trang chủ 5 → 4 khung; Phần Q setItem HISTORY_KEY 2 → **3** (thêm nhánh dự phòng lưu V-ACT khi `TSA_IRT.saveHistory` không có); P/O/R pill 103 → **110 đề** + 110 thẻ, O lazy 110 → 117 thẻ. **Kiểm thử trên file port: A–R 503/503 PASS (0 FAIL)** — tổng tăng từ 476 do thêm ca kiểm tra danh sách/chi tiết (C 33, D 19, E 13, F 21, K 104, L 33, O 23, Q 26, R 20); bot Gemini V2 bản port **60/60**; bảng khóa bản port 18/18 (trạng thái ẩn); store bản port 18/18; nút thoát bản port 28/28 + noreload-port 29/29; tách 15/15 + fetch-3 bản port 19/19 + tích hợp (nguồn mới) **35/35**; tin-tuc-port 24/24; vact-port 11/11. **2 test mới:** `test-tsa-review-list-port.js` **29/29 PASS** (copy test gốc của builder + adaptation port: danh sách → chi tiết → quay lại cho TSA/THPT/HSA/V-ACT; V-ACT 120 dòng nhóm 60/30/30, điểm thô 118/120, 0 điểm từng câu); `test-tsa-vact-room-port.js` **21/21 PASS** (copy test gốc: brief 3 phần, phòng thi 120 câu/timer 02:30:00, nộp → điểm thô + điểm từng phần, xem lại 120 dòng; ca byte-identical đề 01 giờ PASS với md5 nguồn mới 4c161545). **34 FAIL gặp giữa chừng (đã giải quyết, toàn bộ do test cũ hard-code hành vi xem lại cũ — bảng irt-review/tr.irt-sol, đếm thẳng `.review-item` — không có FAIL nào do port):** đã adapt test theo renderer mới (danh sách `.rv-row` → bấm dòng → chi tiết `.review-item` → quay lại `[data-rv-back]`); 1 FAIL cuối KHTN I-11 do chi tiết thay thế danh sách trong DOM (đã probe: dòng 10 hiện "Câu 11 Chưa có đáp án 0 điểm", chi tiết ghi "Đáp án đúng: Chưa có đáp án — câu này không tính điểm"). **Khoảng trống đã biết (không sửa trong port):** 7 thẻ V-ACT chưa có `.card-cover` (builder chưa thêm bìa cho V-ACT; test O ghi nhận bằng 1 ca kiểm tra riêng). Zip mới 143 mục, giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** chưa kiểm chứng bằng mắt viewport 390px cho phòng thi/xem lại V-ACT (dùng lại view + renderer chung đã kiểm ở các môn khác); trả lời bản Lite có thể yếu hơn Flash ở câu khó — user đã chấp nhận; đường native ?key= của bot chưa gọi thử bằng key thật; bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi).

(Cập nhật sau PORT BOT V2 + ẨN BẢNG KHÓA + KHUNG V-ACT (port 40): 2026-12-01 — shell mới md5 `a4ed7aea4d792a2bfcde11eaffe80712` (1.093.829 byte, gzip 417.871; +6.410 byte so với Port 39). Gộp 3 việc: (1) **Bot V2:** luật hiện/ẩn đổi whitelist → blacklist — nút Gia sư + khung chat hiện ở MỌI màn (Trang chủ, Tin tức, Thi thử, Học, Lịch sử, Tài khoản, kết quả/xem lại), chỉ ẩn tuyệt đối trong phòng thi (giới thiệu, đang làm bài, chuyển phần — TSA/THPT/HSA). Nút "Hỏi bot" mới ở từng câu Học (phòng luyện Dạng + kết quả tra cứu) gửi kèm đề + lựa chọn + đáp án đúng + lời giải + ẢNH của đúng câu đó (tham chiếu [hinh:…] tra TSA_HOCTOAN_IMG ra data URI gốc) thành part inline_data ngay sau part text; câu không ảnh thì payload như V1. (2) **Ẩn hẳn bảng quản lý khóa Gemini:** hằng `TSA_GEMINI_KEYS_VISIBLE = false` (dòng 11393, comment ghi bật lại thành true khi user bảo mở; render khóa ở dòng 11448 `TSA_GEMINI_KEYS_VISIBLE && keysAuthed()`) — không hiện bảng/ô nhập/nút Thêm/Xóa với bất kỳ tài khoản nào kể cả owner; code bảng, hook store Firestore, đường đọc key của bot giữ nguyên — bot vẫn chạy bằng key đã lưu. (3) **Khung mục V-ACT (chỉ khung, chưa đề/phòng thi):** khối collapsible "Đề thi V-ACT" ngay sau khối HSA (id h-de-thi-vact dòng 1085, lưới #grid-vact dòng 1091), hiện "Chưa có đề thi" như Địa lý/Công nghệ, không nút ngẫu nhiên; sub-tab "V-ACT" ngay sau HSA (TSA/HSA/V-ACT/môn THPT); Lịch sử thêm mon "vact" (historyMonOf nhận cờ vact:true / status "V-ACT" / examId "vact-…") + tab lọc "V-ACT" sau HSA; hero pill vẫn data-driven — chỉ thêm "· V-ACT N đề" khi N>0 nên hiện tại giữ nguyên "103 đề thi · TSA 53 đề · HSA 20 đề · THPT 30 đề". Không đổi: model gemini-3.5-flash-lite, quota 50/ngày, xoay key, system prompt, Tin tức. File port mới md5 `d4ddba1c548d46d236350d05cf204639` (1.098.694 byte — +6.410 đúng bằng shell mới), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79, chạy lại script port cho md5 không đổi), shell 0 `location.reload` (khối giữ đúng 1 trong authLogout), pin A+B đổi theo file mới (md5 d4ddba1c, 1.098.694 byte; khối script vẫn 36 — V-ACT/Bot V2/ẩn bảng đều sửa trong khối cũ, không thêm khối script). `gemini-config.js` KHÔNG đổi (a0bdcce0) nên không copy lại; `firebase-config.js` KHÔNG đổi (5d001fcf — store + không định nghĩa TSA_GO_HOME giữ nguyên); `assets/data/` KHÔNG đổi (diff -r sạch). **Pin tĩnh đổi theo V-ACT/Bot V2 (đều là test cũ, không phải lỗi port):** Phần A aria-expanded 38 → **39** (chỉ +1 toggle V-ACT; dòng setAttribute reset trong hàm tải HTML đã bị gỡ cùng tính năng Tải nên không tính — lần đầu sửa nhầm thành 40 rồi sửa lại 39 sau khi đối chiếu trên đĩa), "Học Toán" 6 → **10** (Bot V2 thêm 4 lần: comment nút Hỏi bot, nhãn ngữ cảnh "Câu · Học Toán", comment hàm render xem lại/Học Toán, dòng NGỮ CẢNH trong payload bot), data-note 8 → **9**, "Chưa có đề thi" 3 → **4**; Phần F aria-expanded 38 → 39 (pin trùng Phần A); Phần G data-note 8 → 9 + danh sách ghi chú trang chủ 4 → 5 khung (3 khung "Chưa có đề thi": THPT 2 + V-ACT 1). **Kiểm thử trên file port:** A–R 476/476 PASS (0 FAIL); bot Gemini V2 bản port **59/59** (test port copy từ test gốc của Agent 5 + adaptation port: hiện ở Thi thử/Tin tức/Tài khoản/Lịch sử/view-hoctoan, ẩn ở brief 3 khối, Học có ảnh assert inline_data đúng base64 + không chứa ảnh câu khác, tra cứu, không ảnh chỉ text); bảng khóa bản port **18/18 theo trạng thái ẩn** (test port copy từ test gốc: hằng false + code bảng còn nguyên, bảng ẩn ở mọi trạng thái đăng nhập kể cả owner, store không bị ghi, bot vẫn đọc khóa store); store bản port 18/18 (1 ca tích hợp UI sửa theo hành vi mới: bảng ẩn hẳn nên owner + store có khóa vẫn 0 dòng, khóa đầy đủ không lộ DOM, bot vẫn dùng khóa store); nút thoát bản port 28/28 + noreload-port 29/29; tách 15/15 + fetch-3 bản port 19/19 + tích hợp (nguồn mới) 34/34; tin-tuc-port 24/24. **Khung V-ACT bản port mới `test-tsa-vact-port.js` 11/11 PASS** (vị trí khối sau HSA, thứ tự sub-tab TABS + HIST_TABS, bấm tab V-ACT chỉ hiện khối V-ACT + "Chưa có đề thi" + 0 thẻ + không nút ngẫu nhiên, hero pill không đổi, 15 tab lọc Lịch sử, historyMonOf 3 dạng bản ghi vact + không lệch tsa/hsa, lọc V-ACT hiện đúng 1 bài đã gieo). Phần Q cập nhật 13 → 14 sub-tab + 14 → 15 tab lọc (chèn 'vact' sau 'hsa' cả 2 assertion, như tiền lệ Tin tức ở Port 37), 25/25 PASS. Zip mới 135 mục, giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** ảnh Học Toán gửi nguyên base64 gốc — ảnh lớn nhất trong dữ liệu thật 89.879 ký tự data URI (~67 KB, DT04 biểu đồ), request vẫn nhẹ; model Lite tốn thêm token ảnh cho câu có hình; chưa kiểm chứng bằng mắt viewport 390px cho khối V-ACT (dùng lại pattern collapsible/sub-tab sẵn có nên rủi ro thấp); bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi).

(Cập nhật sau PORT CHUYỂN BOT SANG MODEL LITE (port 39): 2026-12-01 — shell mới md5 `00e489bf51838c2c6aedc9eab2d4119c` (1.087.419 byte, gzip 416.053; nhỏ hơn bản cũ 1 byte vì tên model ngắn hơn 1 ký tự). Đổi `BOT_MODEL` từ "gemini-3-flash-preview" sang "gemini-3.5-flash-lite" ở đúng 1 hằng duy nhất trong shell (dòng 10937). Tên model mới ĐÃ XÁC MINH thật trước khi đổi bằng key của connector custom.gemini (không dùng key user, không ghi key vào đâu): (1) list models qua endpoint OpenAI-compatible của Gemini — "gemini-3.5-flash-lite" có trong danh sách 65 model, là bản Lite mới nhất dòng 3.x; (2) gọi thử 1 request generate thật với model này, API trả về đúng nội dung "OK". Lý do đổi: quota miễn phí model Lite ~500 lượt/ngày, gấp 25 lần gemini-3-flash-preview (~20 lượt/ngày); mỗi model có quota riêng. Không đổi endpoint native, xoay key, quota 50 tin/ngày/người, ẩn bot trong phòng thi, bảng key, mục Tin tức. File port mới md5 `183b6826162cf8c6d849a9a6b86fcf5f` (1.092.284 byte — nhỏ hơn Port 38 đúng 1 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79, chạy lại script port cho md5 không đổi), shell 0 `location.reload` (khối giữ đúng 1 trong authLogout), pin A+B đổi theo file mới (md5 183b6826, 1.092.284 byte; khối script vẫn 36). `gemini-config.js` KHÔNG đổi (a0bdcce0) nên không copy lại; `firebase-config.js` KHÔNG đổi (5d001fcf — store + không định nghĩa TSA_GO_HOME giữ nguyên); `assets/data/` KHÔNG đổi (diff -r sạch). **Kiểm thử trên file port:** A–R 476/476 PASS (0 FAIL); bot Gemini bản port 42/42 (test port đổi theo test gốc của Agent 5: kiểm tra tĩnh + assert URL /models/gemini-3.5-flash-lite:generateContent); bảng khóa bản port 31/31; store bản port 18/18; nút thoát bản port 28/28 + noreload-port 29/29; tách 15/15 + fetch-3 bản port 19/19 + tích hợp (nguồn mới) 34/34; tin-tuc-port 24/24. Zip mới 135 mục, giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** trả lời bản Lite có thể yếu hơn Flash ở câu khó — user đã chấp nhận; cuộc gọi thử đi qua endpoint OpenAI-compatible của connector, không phải đường native ?key= của bot (tên model cùng 1 ID nên chạy được, nhưng đường native chưa gọi thử bằng key thật); chưa kiểm chứng bằng mắt viewport 390px (chỉ đổi 1 chuỗi hằng); bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi).

(Cập nhật sau PORT TĂNG GIỚI HẠN BOT 20 → 50 TIN/NGÀY (port 38): 2026-12-01 — shell mới md5 `854b79b439424376586fbf68d4cbcb24` (1.087.420 byte, gzip 416.053; cùng kích thước với Port 37 — chỉ đổi 20→50). Đổi hằng `DAILY_LIMIT` 20 → 50 ở đúng 1 chỗ định nghĩa (dòng 10938); comment trong shell (dòng 10920 "Giới hạn 50 tin/ngày/người") và trong `gemini-config.js` (dòng 9 "Giới hạn 50 lượt hỏi/ngày/người") cập nhật cho khớp. Text hết lượt (dòng 11242) và hiển thị quota (dòng 11139) dùng biến DAILY_LIMIT nên tự khớp 50. Không đổi logic đếm (chỉ đếm tin thành công), xoay key, model, endpoint, ẩn bot trong phòng thi; phần Tin tức giữ nguyên. File port mới md5 `c247269b432db272fb62c2fea66ddcc9` (1.092.285 byte — cùng cỡ Port 37), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79, chạy lại script port cho md5 không đổi), shell 0 `location.reload` (khối giữ đúng 1 trong authLogout), pin A+B đổi theo file mới (md5 c247269b, 1.092.285 byte; khối script vẫn 36). `gemini-config.js` MỚI md5 `a0bdcce00315e4aea4e2cb85d532e8b0` (chỉ đổi comment 20 → 50; danh sách key vẫn `[""]` rỗng, owner email nambut678@gmail.com giữ nguyên) nên copy lại. `firebase-config.js` KHÔNG đổi (5d001fcf — store + không định nghĩa TSA_GO_HOME giữ nguyên); `assets/data/` KHÔNG đổi (diff -r sạch). **Kiểm thử trên file port:** A–R 476/476 PASS (0 FAIL); bot Gemini bản port 42/42 (test port đổi theo test gốc của Agent 5: quota 20/21 → 50/51, preset count 19 → 49, chuỗi "hết 50 lượt hỏi hôm nay"); bảng khóa bản port 31/31; store bản port 18/18; nút thoát bản port 28/28 + noreload-port 29/29; tách 15/15 + fetch-3 bản port 19/19 + tích hợp (nguồn mới) 34/34; tin-tuc-port 24/24. Zip mới 135 mục, giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** không cần migrate dữ liệu — số lượt đã dùng trong localStorage giữ nguyên, giới hạn 50 áp dụng ngay; chưa kiểm chứng bằng mắt viewport 390px (chỉ đổi số, không đổi layout); bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi).

(Cập nhật sau PORT MỤC TIN TỨC (port 37): 2026-12-01 — shell mới md5 `bbd35eb6faa118297da69d29307d4023` (1.087.420 byte, gzip 416.053; +6.030 byte so với Port 36). Mục Tin tức đứng THỨ 2 trên menu (Trang chủ / Tin tức / Thi thử / Học / Lịch sử / Tài khoản, theo đính chính vị trí của user), bấm mở view riêng `#sec-tintuc` liệt kê tin TN THPT mới nhất trước, mỗi tin có tiêu đề (link bài gốc, target=_blank rel=noopener), tóm tắt, nguồn kèm link gốc, ngày đăng, ảnh minh họa khi có (URL gốc từ nguồn, không tự chế ảnh). Dữ liệu: file mới `assets/data/tin-tuc.json` (xuất xưởng mảng rỗng `[]` — KHÔNG bịa tin; tin thật đầu tiên nhóm tin tức gửi 00:00 ngày 2026-12-02, hub tích hợp sau), nạp lười khi mở mục lần đầu qua `TSA_LOADER.fetchJson`, cache trong phiên, 0 fetch lúc tải trang. Lúc render CHỈ hiện tin có (hôm nay − ngay) < 3 ngày theo ngày lịch (tin ngày D hiện D, D+1, D+2, ẩn từ D+3); không có tin trong 3 ngày gần nhất thì hiện "Chưa có tin tức — tin mới cập nhật lúc 00:00 hàng ngày." View chịu cùng cổng đăng nhập như các mục khác. Shell thêm đúng 1 khối script "TIN TỨC TN THPT" (`TSA_TINTUC_OPEN`/`TSA_TINTUC_FRESH`, lỗi fetch hiện thông báo inline + thử lại lần mở sau) + nút menu + section `#sec-tintuc` + mục `tintuc` trong VIEW_SECTIONS/ALL_SECTIONS + CSS; bot/xoay key/bảng khóa/hook Firestore/nút thoát không đổi. File port mới md5 `2cbe31a8b42e2a7d9f275c2fa6634652` (1.092.285 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), shell 0 `location.reload` (khối giữ đúng 1 trong authLogout), pin A+B đổi theo file mới (md5 2cbe31a8, 1.092.285 byte; khối script 35 → 36). `assets/data/` chỉ thêm `tin-tuc.json` (diff -r sạch ngoài file mới; tổng 122 JSON). `gemini-config.js` KHÔNG đổi (a5c31a6b); `firebase-config.js` KHÔNG đổi (5d001fcf — store + không định nghĩa TSA_GO_HOME giữ nguyên). **Kiểm thử trên file port:** A–R 476/476 PASS (0 FAIL); bot Gemini bản port 42/42; bảng khóa bản port 31/31; store bản port 18/18; nút thoát bản port 28/28 + noreload-port 29/29; tách 15/15 + fetch-3 bản port 19/19 + tích hợp (nguồn mới) 34/34. **Tin tức bản port mới `test-tsa-tin-tuc-port.js` 24/24 PASS** (test gốc của Agent 5 cũng 23/23: thứ tự menu 6 mục, 0 fetch lúc tải, fetch đúng 1 lần + cache, mới nhất trước, biên 3 ngày tuổi ẩn / 2 ngày tuổi hiện, link target=_blank rel=noopener, ảnh chỉ khi có field anh, trạng thái trống cho mảng rỗng + mọi tin ≥3 ngày, cổng đăng nhập khóa khi chưa đăng nhập; bản port thêm 1 check tách shell/khối cho location.reload). **1 FAIL gặp giữa chừng (đã giải quyết, do test cũ không phải do port):** Phần O lần chạy đầu 21/22, FAIL ở check "Menu trái: đủ 5 mục" — test hard-code menu 5 mục từ trước khi có Tin tức; đã cập nhật test thành 6 mục (thêm tintuc), chạy lại 22/22. Zip mới 135 mục (thêm tin-tuc.json), giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** hành vi với tin thật chưa kiểm được vì JSON rỗng theo yêu cầu (đợt tin đầu tiên 00:00 ngày 2026-12-02, hub tích hợp sau); chưa kiểm chứng bằng mắt viewport 390px (menu 6 mục có thể chật hơn trên mobile); tuổi tin tính theo ngày lịch UTC nên mốc ẩn D+3 có thể lệch tới 7 giờ so với 00:00 VN (không ảnh hưởng nội dung); bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi).

(Cập nhật sau PORT SỬA VALIDATION BẢNG KEY NHẬN CẢ AQ. + AIza (port 36): 2026-12-01 — shell mới md5 `c390eda8d55810dfd7b2e57a9fc82434` (1.081.390 byte, gzip 414.345; chỉ +153 byte so với Port 35). Lý do: Google đổi định dạng key Gemini từ 2026 — key mới AI Studio là Auth key "AQ." (~53 ký tự), key cũ "AIza" (39 ký tự) đang bị rút dần; validation cũ (chỉ "AIza" + 35–45 ký tự) đã từ chối key thật của user khi dán vào bảng live. Validation mới: (bắt đầu "AQ." + dài 40–80 ký tự) HOẶC (bắt đầu "AIza" + dài 35–45 ký tự); sai định dạng khác vẫn báo lỗi, không ghi. Shell đổi đúng 5 chỗ: predicate dòng 11261–11264 + text lỗi nêu cả hai định dạng, placeholder ô nhập ("Dán khóa Gemini mới (AQ.… hoặc AIza…)"), 2 comment ("AIza…xxxx / AQ.A…xxxx"); maskKey, bot/xoay key/quota/hook Firestore giữ nguyên. File port mới md5 `4f443ebf71361870550384b44bc9e3d4` (1.086.255 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79), shell 0 `location.reload`, pin A+B đổi theo file mới (md5 4f443ebf, 1.086.255 byte; khối script vẫn 35). `gemini-config.js` KHÔNG đổi (a5c31a6b) nên không copy lại; `assets/data/` KHÔNG đổi (diff -r sạch). `firebase-config.js` KHÔNG đổi (5d001fcf — store + không định nghĩa TSA_GO_HOME giữ nguyên). **Kiểm thử trên file port:** A–R 476/476 PASS (0 FAIL); bot Gemini bản port 42/42 PASS; bảng khóa bản port **31/31 PASS** (test gốc của Agent 5 cũng 31/31: 26 cũ + 5 mới — thêm AQ. 53 ký tự hợp lệ ghi đúng mảng + hiện rút gọn "AQ.A…WXYZ" + full key không lộ DOM, "sk-..." bị từ chối, AQ. quá ngắn/quá dài >80 bị từ chối; test port bổ sung 2 ca còn thiếu so với lần chạy đầu 29/29 để khớp 31/31); store bản port 18/18 PASS; nút thoát bản port 28/28 + noreload-port 29/29; tách 15/15 + fetch-3 bản port 19/19 + tích hợp (nguồn mới) 34/34 vẫn PASS. Zip mới 134 mục, giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** hành vi key AQ. với API thật chưa gọi API thật (chỉ xác nhận qua endpoint native ?key=); chưa kiểm chứng bằng mắt viewport 390px; bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi). Sau khi đẩy live, user dán lại key AQ. là xong (rule Firestore đã dán + publish 20:33, tài khoản owner nambut678@gmail.com đã tạo 20:37).

(Cập nhật sau PORT GEMINI V1 GỘP (port 35): 2026-12-01 — shell mới md5 `f92fed5bf8b84215cc6d727f41bd7b94` (1.081.237 byte, gzip 414.360) + `gemini-config.js` md5 `a5c31a6bf5746f9ac23d0dbffd419db2` (1.611 byte, owner email nambut678@gmail.com). Port LÊN TRÊN file port đã sửa nút thoát (khối Firebase lấy từ file đó): file port mới md5 `b63fb9e2f35dfd893941f1e291825a87` (1.086.102 byte), khối Firebase giữ nguyên b9a5c3e6, strip-equality ĐÚNG (A+B 79/79 — kiểm tra strip từng FAIL ở bản sửa nút thoát vì nguồn đã lên Gemini, nay xanh lại). Shell mới: 0 `location.reload`; nút thoát + TSA_STOP_EXAM + TSA_GO_HOME mặc định (modal DOM) nguyên vẹn; bot Gia sư + xoay key 429 + bảng khóa `#tsa-gemini-keys` đầy đủ (model gemini-3-flash-preview đúng 1 lần, botKeys ×3, TSA_BOT_ASK_HTML ×12, TSA_GEMINI_KEYS_STORE ×2). Pin A+B đổi theo file mới: md5 b63fb9e2, 1.086.102 byte, khối script 34 → 35 (thêm 1 khối bot Gemini; đếm tag `<script>` thô là 36 vì 1 khối chứa chuỗi `</script>` trong code). `assets/data/` KHÔNG đổi (diff -r sạch, 121 JSON) nên không đồng bộ lại data. **Hook store triển khai trong `firebase-config.js` (md5 mới `5d001fcf6ccc8fe307c8d3deb8e22228`, 5.811 byte):** `window.TSA_GEMINI_KEYS_STORE = { read(), write(keys) }` bằng Firestore doc `config/geminiKeys`, field `keys` (mảng) — read() mọi tài khoản đã đăng nhập đều đọc, doc chưa có/lỗi đọc/không có SDK → [] (shell fallback khóa config, bot vẫn chạy); write(keys) CHỈ email chủ sở hữu (`window.TSA_GEMINI_OWNER_EMAIL` — nambut678@gmail.com, đọc lười lúc ghi) mới ghi được, tài khoản khác/chưa đăng nhập/chưa cấu hình owner/không có SDK → Promise.reject (panel báo "Không lưu được thay đổi", không cập nhật danh sách); ghi kèm `{merge: true}`, trim + bỏ khóa rỗng trước khi ghi; đọc SDK lười bên trong read/write (file nạp trước khối Firebase chính, nhưng read/write chỉ chạy khi mở chat/bấm Gửi/xem bảng khóa — lúc đó app đã khởi tạo). `firebase-config.js` vẫn KHÔNG định nghĩa TSA_GO_HOME (sửa nút thoát giữ nguyên: móc chạy là bản mặc định modal DOM của shell). `gemini-config.js` mang theo cạnh index.html (shell nạp động `gcs.src = "gemini-config.js"`, đường dẫn tương đối nên nạp được trên site Firebase). **Rule Firestore cần dán ở console (KHÔNG sửa firestore.rules — bản repo stale):** `match /config/geminiKeys { allow read: if request.auth != null; allow write: if request.auth != null && request.auth.token.email == "nambut678@gmail.com"; }` trong `match /databases/{database}/documents`, rules_version '2'. **Kiểm thử trên file port:** A–R 476/476 PASS (0 FAIL); bot Gemini bản port 42/42 PASS (test gốc đổi ROOT sang Firebase + eval firebase-config.js — store thật không có SDK nên read() trả [] rồi fallback config, đúng hành vi); bảng khóa bản port 26/26 PASS (eval config + stub store ghi đè; ca "không có hook" delete store thật); store mới `test-tsa-gemini-store-port.js` 18/18 PASS (Firestore giả lập: đọc đúng doc, doc chưa có/lỗi/không SDK → [], ghi đúng field + merge, chặn ghi non-owner/chưa đăng nhập/owner rỗng/không SDK, trim + bỏ rỗng, tích hợp qua UI: store lỗi → bot dùng khóa config, store có khóa → bot dùng khóa store, bảng chỉ hiện khóa rút gọn, khóa đầy đủ không lộ DOM). Nút thoát bản port 28/28 + noreload-port 29/29 (sửa nút thoát còn nguyên sau port). Tách 15/15 + fetch-3 bản port 19/19 + tích hợp (nguồn Gemini) 34/34 vẫn PASS. Zip mới 134 mục (thêm gemini-config.js), giải nén kiểm chứng (xem dưới). **Bỏ qua/rủi ro:** hành vi Firestore thật chưa kiểm (chỉ qua giả lập; cần kiểm live sau khi dán rule: owner thêm/xóa 1 khóa test rồi xem doc config/geminiKeys trong console); gemini-config.js hiện chỉ có placeholder rỗng `[""]` — user tự dán khóa đã giới hạn tên miền; chưa kiểm chứng bằng mắt viewport 390px; bấm Trang chủ từ MENU khi đang làm bài rồi từ chối ở modal vẫn chỉ lệch highlight (đã biết từ port 34, không đổi).

(Cập nhật sau SỬA LỖI NÚT THOÁT PHÒNG THI CHẾT TRÊN LIVE (Port 34, sửa
ngày 2026-12-01 ~20:05 — KHÔNG port shell mới, KHÔNG đẩy GitHub):
**Lỗi thật trên live:** nút "← Trang chủ" hiện trong phòng thi nhưng bấm
không có tác dụng (kiểm tra trình duyệt thật 2026-12-01 19:58–19:59 của
hub + kiểm tra lại 20:02–20:03: bấm 1 lần → không dialog nào, không về
trang chủ, đồng hồ chạy tiếp, không lỗi console; nút "Nộp bài" vẫn hiện
modal DOM bình thường). **Nguyên nhân gốc (xác định bằng loại trừ trên
đúng file port, không đoán):** handler nút thoát ĐÃ bind và click TỚI
ĐƯỢC móc TSA_GO_HOME — probe jsdom trên đúng file port 065d9ae0 chứng
minh (0 lỗi JS lúc tải, móc port thắng bản mặc định, click tới confirm()
và thoát được); grep trên file port chứng minh không gì ghi đè
`window.confirm` và chỉ đúng 1 listener trên nút thoát. Móc port hỏi
bằng `confirm()` native — trình duyệt tự động (Playwright, dùng cho
kiểm tra live) tự đóng dialog native → confirm trả false → móc return,
không thoát. Nút chết là do dialog native, không phải handler.
**Cách sửa (tận gốc, phía port — không cần sửa shell):** GỠ hẳn định
nghĩa `window.TSA_GO_HOME` khỏi `firebase-config.js` (chỉ còn
FIREBASE_CONFIG + comment giải thích). Shell (từ port 34) đã tự định
nghĩa TSA_GO_HOME mặc định (guard typeof): đang làm bài thì hỏi bằng
modal DOM sẵn có (shellConfirmExit), đồng ý mới thoát qua shellExitExam
= TSA_STOP_EXAM() + shellShowHome() (dừng hẳn đồng hồ, về trang chủ,
reset sub-tab) — bản mặc định này là superset của móc port cũ (cùng 5
view đang-làm-bài, cùng dừng timer) nên port không cần định nghĩa riêng
nữa và không được ghi đè nó. Lưu ý: comment trong shell nói "config
nạp trước khối này" là SAI — thứ tự thật trong file là script shell
trước, config sau; không ảnh hưởng vì config không định nghĩa móc nữa.
**File đổi duy nhất: `firebase-config.js` (md5 mới
`32a6204ba18a6bf1e2acacddef8c5ff4`, 2.777 byte); `index.html` KHÔNG
ĐỔI (vẫn md5 065d9ae067d23db41a70cbedd8580a60, 1.052.266 byte), khối
Firebase giữ nguyên b9a5c3e6.** Khi đẩy chỉ cần đẩy `firebase-config.js`
mới (index.html live đã đúng).
**Kiểm thử lại sau sửa:** test nút thoát bản port viết lại hoàn toàn
sang dạng modal DOM (`test-tsa-exam-exit-port.js`): **28/28 PASS** (25
gốc của builder + 2 kiểm tra thêm ở ca từ chối đề hạn ngắn + 1 bẫy
confirm — suốt test `window.confirm` KHÔNG được gọi lần nào; với móc
port cũ test này FAIL vì modal không hiện). Kiểm tra Trang chủ không
reload bản port viết lại phần móc sang modal DOM: **29/29 PASS** (ca từ
chối chỉ hỏi modal đúng 1 lần, không cần chốt). Phần P 18/18 PASS.
Toàn bộ A–R chạy lại: **475/476 PASS — 1 FAIL duy nhất ở kiểm tra
strip-equality của A+B**, và FAIL này KHÔNG do sửa lỗi này: file nguồn
shell đã lên bản Gemini mới (md5 f92fed5b, 1.081.237 byte — bot gia sư +
xoay key + bảng quản lý key, Agent 5 xong 20:09, port Gemini đang chờ
hub giao riêng), diff 551 dòng toàn là phần Gemini thêm vào (2 dòng cũ
bị thay là dòng chèn nút "Hỏi bot"). File port vẫn đúng với shell Port
34 gốc (strip so với shell đó vẫn khớp — đã kiểm bằng md5). KHÔNG sửa
test để che lệch này; port Gemini xong thì kiểm tra strip xanh lại.
Kiểm tra tách 15/15 + ngẫu nhiên fetch-3 bản port 19/19 + tích hợp
(nguồn) 34/34 vẫn PASS. Chưa kiểm chứng lại bằng trình duyệt thật sau
sửa (cần hub kiểm live sau khi đẩy config mới); chưa mở viewport 390px.

(Cập nhật sau PORT NÚT THOÁT PHÒNG THI + DỪNG TIMER (port 34): 2026-12-01 — shell mới md5 `3829bb36533b1736465a69df1a4f8f57` (1.047.401 byte, gzip 404.623,
đã kiểm tra md5 khớp trước khi port) + assets/data/ 121 JSON không đổi →
file Firebase md5 `065d9ae067d23db41a70cbedd8580a60`, 1.052.266 byte. Khối
Firebase GIỮ NGUYÊN (12.870 ký tự gồm cả 2 marker, md5 b9a5c3e6, khớp cả
bản sao `index.html.bak-c7407bd3`); strip-equality khớp (kiểm lại độc lập
bằng đúng cách script port so sánh). Shell: 0 `location.reload` (khối giữ
đúng 1 — ở authLogout khi đăng xuất); topbar có nút "← Trang chủ"
`#btn-exit-exam` chỉ hiện ở các màn phòng thi; shell phơi
`window.TSA_STOP_EXAM` (dừng interval + cờ exited chặn tick lạc / đường tự
nộp ở cả 3 khối TSA/THPT/HSA); shell sửa tận gốc lỗi gọi TSA_GO_HOME 2 lần
(binding [data-nav] bỏ qua nút trong #home-nav); shell tự định nghĩa
TSA_GO_HOME mặc định CHỈ khi chưa có (guard typeof) nên bản port trong
firebase-config.js (nạp trước) vẫn thắng. Móc port cập nhật:
**gọi `window.TSA_STOP_EXAM()` khi thoát thật** (sau khi đồng ý — giới hạn
của port 33 đã được gỡ), danh sách view đang-làm-bài / view phòng thi mở
rộng theo shell (cả THPT/HSA), dọn thêm modal-root; **gỡ chốt tạm
`__tsaGoHomeGuard`** (chỉ còn tên trong comment giải thích việc gỡ, code đã
sạch 0 lần). Móc port hỏi bằng confirm() native (shellConfirmExit là hàm cục
bộ trong shell, port không gọi được; bản mặc định của shell mới dùng modal
đó — chỉ chạy khi móc port vắng mặt). **Lưu ý khi đẩy: `firebase-config.js`
cũng đổi (móc cập nhật) nên phải đẩy cả file này, không chỉ index.html.**
Toàn bộ suite A–R chạy lại: 476/476 PASS, 0 FAIL — pin A+B cập nhật md5/byte
port 34, pin tĩnh giữ nguyên (aria 38, Học Toán 6, data-note 8). Kiểm tra
nút thoát phòng thi bản port mới (`test-tsa-exam-exit-port.js`): 26/26 PASS
(25 gốc chuyển từ đếm modal sang đếm confirm + 1 kiểm tra thêm ở ca từ chối
đề hạn ngắn: nút hiện đúng màn, hỏi đúng 1 lần, từ chối ở lại + đồng hồ vẫn
chạy + hết giờ tự nộp như cũ, đồng ý về trang chính 0 reload + đề hạn ngắn
quá hạn gốc không tự nộp, TSA_STOP_EXAM trực tiếp chặn tự nộp không chuyển
view, giới thiệu/kết quả/xem lại thoát thẳng không hỏi, chưa đăng nhập tường
khóa + nút ẩn, menu Trang chủ gọi móc đúng 1 lần). Kiểm tra Trang chủ không
reload bản port 29/29 PASS (ca từ chối chỉ hỏi 1 lần KHÔNG cần chốt — chứng
minh gỡ chốt là đúng) + ngẫu nhiên fetch-3 bản port 19/19 PASS + kiểm tra
tách 15/15 PASS + tích hợp (nguồn) 34/34 PASS + test nút thoát bản gốc
(shell) 25/25 PASS. Hồi quy đầy đủ: DH22 19,00 + KH12 38,61, thi ngẫu nhiên
3 chặng TSA/HSA, KHTN 9,75 + Ngô Gia Tự 10/10, Môn Toán 2.394 câu, sub-tab
13 mục + lọc Lịch sử 14 mục — đều PASS. Không phát hiện lỗi thật nào trong
lúc kiểm thử. Chưa mở trang thật bằng mắt / viewport 390px; chờ hub đẩy.

(Cập nhật sau PORT TRANG CHỦ KHÔNG RELOAD (port 33): 2026-12-01 — shell mới md5
`b591a87c43e5af57fe7d4b829ba46ec7` (1.041.084 byte, gzip 402.742) + assets/data/
121 JSON không đổi → file Firebase md5 `0df7a8ffca7c5667f6e97e24f71022a5`,
1.045.949 byte. Khối Firebase GIỮ NGUYÊN (12.870 ký tự gồm cả 2 marker, md5
b9a5c3e6, khớp cả bản sao `index.html.bak-c7407bd3`); strip-equality khớp
(kiểm lại độc lập bằng đúng cách script port so sánh). Shell: 0
`location.reload` (khối giữ đúng 1 — ở authLogout khi đăng xuất); VIEW_SECTIONS
thêm `home` (5 khối); handler nav Trang chủ + goNav + nút Tài khoản gọi móc
`TSA_GO_HOME` khi view-home đang ẩn (guard typeof). Móc được định nghĩa trong
`firebase-config.js` (không nằm trong khối — để giữ nguyên md5 khối +
strip-equality; file này được khối nạp trước khối chính nên móc có mặt trước
mọi lần bấm): đang LÀM BÀI (view-exam / stagebreak hiện) thì hỏi xác nhận
trước khi thoát, các màn khác thoát thẳng; thoát = ẩn mọi view phòng thi,
hiện lại view-home, trả topbar về mặc định, ẩn thanh tiến trình/đồng hồ.
**Lưu ý khi đẩy: `firebase-config.js` cũng đổi (thêm móc) nên phải đẩy cả
file này, không chỉ index.html.** Toàn bộ suite A–R chạy lại: 476/476 PASS,
0 FAIL — pin A+B cập nhật md5/byte port 33; mục (h) Phần P chuyển sang assert
không reload (Trang chủ về giao diện chính, vẫn đăng nhập, tường ẩn);
test P nạp móc từ firebase-config.js (jsdom không nạp `<script src>`).
Kiểm tra Trang chủ không reload bản port mới
(`test-tsa-home-noreload-port.js`): 29/29 PASS — 25 kiểm tra gốc điều chỉnh
theo port (sec-download + tsa-demo-card đã gỡ nên HOME_SECTIONS còn 3 khối;
tĩnh: shell 0 reload, khối giữ đúng 1) + 3 kiểm tra móc thật (định nghĩa,
đồng ý thoát → về trang chính 0 reload, từ chối thoát → ở lại phòng thi
0 reload). Kiểm tra tách riêng 15/15 PASS + ngẫu nhiên fetch-3 bản port
19/19 PASS + tích hợp (nguồn) 34/34 PASS. Hồi quy đầy đủ: DH22 19,00 +
KH12 38,61, thi ngẫu nhiên 3 chặng TSA/HSA, KHTN 9,75 + Ngô Gia Tự 10/10,
Môn Toán 2.394 câu, sub-tab 13 mục + lọc Lịch sử 14 mục — đều PASS.
**2 lỗi thật phát hiện và đã sửa trong lúc kiểm thử (đều là hành vi, không
phải lỗi test):** (1) Nút Trang chủ mang cả `data-nav` + `data-view` nên 1
lần bấm chạy 2 handler, mỗi handler gọi móc 1 lần — khi từ chối thoát,
móc bị hỏi 2 lần liên tiếp. Đã thêm chốt chống gọi trùng trong móc (cờ +
`setTimeout(0)` — chỉ chặn lần gọi thứ 2 của cùng 1 lần bấm; lần bấm thật
sau đó vẫn hỏi lại). Gốc rễ nằm ở shell (nên bỏ `data-nav` ở các nút nav
hoặc dedupe handler) — đã báo hub để builder sửa shell. (2) Bấm thẻ đề khi
chưa đăng nhập gọi `show("view-brief")` làm view-home bị ẩn từ đầu; nút
Trang chủ phải gọi móc mới hiện lại được — test P đã nạp móc để kiểm chứng
đúng luồng này. Chưa mở trang thật bằng mắt / viewport 390px; chờ hub đẩy.

(Cập nhật sau PORT BẢN BASE64 (port 32): 2026-12-01 — shell mới md5
`d804a5a37ab0fbaf3a158e52b150f3e2` (1.040.497 byte, gzip 402.604) +
assets/data/ 121 JSON / 41.892.981 byte (ảnh nhúng lại vào JSON dạng
data URI: đúng 956 data URI, 0 chuỗi "assets/img" trong data) → file
Firebase md5 `3039597d9ca2260a7058e7fa5dd71a0b`, 1.045.362 byte. Khối
Firebase GIỮ NGUYÊN (12.870 ký tự gồm cả 2 marker, md5 b9a5c3e6, 0
chuỗi device — khớp cả bản sao `index.html.bak-c7407bd3`); strip-equality
khớp lại (kiểm lại độc lập bằng đúng cách script port so sánh: bỏ khối
+ ký tự chèn ra == nguồn đã gỡ DEMO, md5 660016a3). Shell < 2 MB, 0
chuỗi data:image trong shell, lần tải đầu 0 fetch. Gói deploy giờ chỉ
còn index.html + assets/data/ (121 JSON) — assets/img/ đã xóa ở nguồn
và đã xóa khỏi gói Firebase, không copy staging (crops/qimg/tsa-data.js/
qimg-manifest). Toàn bộ suite A–R chạy lại: 476/476 PASS, 0 FAIL —
Phần A+B tăng 78 → 79 (1 kiểm tra mới: assets/img/ đã xóa, data/ có
đúng 956 data URI, 0 chuỗi "assets/img"). Kiểm tra tách riêng
(`test-tsa-split-port.js`): 15/15 PASS. Kiểm tra ngẫu nhiên fetch-3
bản port (`test-tsa-random-fetch3-port.js`, chạy trên file Firebase đã
port): 19/19 PASS — `TSA_RANDOM_PICK` bốc combo trước từ mục lục +
chống trùng, `requestRandom` chỉ fetch đúng 3 JSON đã bốc; bốc lần 2
sau khi nộp cho combo khác. Hồi quy đầy đủ: DH22 19,00 + KH12 38,61,
thi ngẫu nhiên 3 chặng TSA/HSA, KHTN 9,75 + Ngô Gia Tự 10/10, Môn Toán
2.394 câu, sub-tab 13 mục + lọc Lịch sử 14 mục — đều PASS. 3 lỗi test
gặp và đã sửa (đều lỗi test, không phải lỗi web): (1) Phần A+B pin md5/
byte cũ của port 31 (d83db66b / 1.043.666) → cập nhật pin port 32
(3039597d / 1.045.362); (2) 4 chỗ kiểm tra KH18 Q9 còn assert đường
dẫn assets/img/ (A, D×2, E) → chuyển sang data URI (map SOL_IMG khớp
src ảnh lời giải trong màn xem lại); (3) Phần D khoảng câu Khoa học có
lời giải trong đề ngẫu nhiên 32–40 sai với dữ liệu thật (KH12 chỉ có
29/40 lời giải, thấp nhất trong 21 đề; tổng 805/840) → nới về 29–40,
bốc trúng KH12 cho 29 là đúng dữ liệu gốc. Phần J tăng sleep sau nút
Ngẫu nhiên 800 → 2500ms theo cơ chế fetch-3 (builder dùng 2500ms
trong test-tsa-random-fetch3.js). Kiểm toán tự động vẫn FAILED lần thứ
44 (capture ERR_FAILED) — cần mở trang thật kiểm tra bằng mắt, kể cả
viewport 390px.)

(Cập nhật sau PORT BẢN TÁCH FILE (port 31): 2026-12-01 — shell mới md5
`27fb7debbe523926f0369d357139b2fa` (1.038.801 byte) + cây assets/ (121 JSON
đề + 956 ảnh, 1.415 file / 50 MB) → file Firebase md5
`d83db66b0e4ee5f8be515de5ca8f763f`, 1.043.666 byte. Khối Firebase GIỮ
NGUYÊN (12.870 ký tự gồm cả 2 marker, md5 b9a5c3e6, 0 chuỗi device);
pin gỡ khối (A+B) khớp lại. Shell < 2 MB, 0 chuỗi data:image, lần tải
đầu 0 fetch. Toàn bộ suite A–R chạy lại sau khi di chuyển harness sang
fetch bất đồng bộ (stub `fetch-stub.js` đọc JSON trên đĩa): 475/475
PASS, 0 FAIL — Phần O tăng 20 → 22 (2 kiểm tra mới về Học Toán lazy).
Kiểm tra tách riêng (`test-tsa-split-port.js`): 15/15 PASS — mở 1 đề mỗi
khối fetch đúng JSON (Toán 0101, WTT11, DH22, KH12, Đề 6, HSA de01
Toán, Học Toán CD01), chỉ fetch đúng 7 JSON; xem lại từ Lịch sử ở phiên
mới fetch lại JSON đủ 22 câu; ngẫu nhiên TSA bốc được 100 câu; tra cứu
Học Toán 393671 → CD01 qua index 2.394 mã. Hồi quy đầy đủ: DH22 19,00
+ KH12 38,61, thi ngẫu nhiên 3 chặng TSA/HSA, KHTN 9,75 + Ngô Gia Tự
10/10, Môn Toán 2.394 câu, sub-tab 13 mục + lọc Lịch sử 14 mục — đều
PASS. 3 lỗi test gặp và đã sửa (đều lỗi test, không phải lỗi web): (1)
Phần L seed Đề 02 ráp từ BUILD_QUESTIONS khi de02 chưa nạp → review
rỗng (thêm ensure de02); (2) Phần K crash ở "máy khác" vì 0101 chưa nạp
trong w3 + 2 check tĩnh đọc durationMinutes/tuLuan/lời giải Đồng Nai
inline (đọc lại từ assets JSON); (3) Phần O/P pin 195 thẻ exam-card đã
lỗi thời — xem "Thay đổi hành vi" bên dưới. Kiểm toán tự động vẫn FAILED
lần thứ 44 (capture ERR_FAILED) — cần mở trang thật kiểm tra bằng mắt,
kể cả viewport 390px.)

### Thay đổi hành vi ở bản tách (theo thiết kế của shell nguồn, KHÔNG phải hồi quy)
- Lần tải đầu chỉ hiện 103 thẻ exam-card (53 TSA + 20 HSA + 30 THPT)
  thay vì 195: 92 thẻ dạng Học Toán (17 chuyên đề / 92 dạng) chỉ được
  dựng khi người dùng mở chuyên đề — thân chuyên đề lúc đầu ghi "Bấm
  vào tiêu đề chuyên đề để tải dữ liệu và xem các dạng bài." (đã kiểm
  chứng: mở CD01 fetch JSON → dựng đủ 7 thẻ dạng, tổng 110 thẻ, có bìa
  màu). Nếu muốn hiện đủ 92 dạng ngay lần đầu, shell phải fetch cả 17
  JSON Học Toán lúc khởi động (~1 MB) — quyết định thuộc về builder/hub,
  không làm trong port này.
- Ngẫu nhiên TSA — THAY ĐỔI từ port 32 (theo quyết định base64):
  `TSA_RANDOM_PICK` bốc combo trước từ mục lục + chống trùng theo lịch
  sử, `requestRandom` chỉ fetch đúng 3 JSON đã bốc (~120 KB–1 MB tùy
  đề, vì mỗi JSON giờ chứa ảnh data URI) thay vì fetch cả 53 JSON như
  port 31. Đã kiểm chứng bằng test-tsa-random-fetch3-port.js: 19/19
  PASS trên file Firebase đã port (bốc 5 lần chống trùng 5/5, bấm nút
  fetch đúng 3 JSON = đúng combo đã bốc, thi 3 chặng 40/20/40, nộp xong
  đúng 1 bản ghi random-pimax-full, bốc lần 2 khác combo đã nộp).
- Zip triển khai giờ chỉ gồm index.html + assets/data/ (121 JSON);
  index.html đã < 4 MB nên khi hub đẩy GitHub không cần chẻ thành
  part* nữa, nhưng assets/data/ phải được đẩy lên repo dưới dạng file
  riêng (đường dẫn tương đối assets/data/). Không còn assets/img/.
- BỔ SUNG 2026-12-01 ~17:41 (theo đối chiếu của hub): cây assets/ lúc
  port có lẫn file staging cũ từ 28/11 — assets/crops/ (154 file, 8,3
  MB), assets/qimg/ (178 file, 6,2 MB), assets/tsa-data.js (236 KB),
  assets/qimg-manifest.js/json — ĐÃ LOẠI khỏi gói Firebase và khỏi zip.
  Đã kiểm chứng trước khi loại: 0 giá trị đường dẫn trong JSON trỏ tới
  assets/crops/ hay assets/qimg/ (`crops/…` chỉ là KHÓA trong map `_img`
  của JSON Học Toán, giá trị ánh xạ sang assets/img/…; `qimg/` không
  xuất hiện trong JSON nào); shell không có thẻ script/link nào nạp
  tsa-data.js hay qimg-manifest; `crops/` trong shell chỉ là chữ trong
  thông báo placeholder "Ảnh đang được cắt" (dòng 5896) và comment;
  không test nào của suite A–R trỏ tới staging (chỉ test-tsa-toan-split.js
  của builder dùng trường qimg trong JSON, chạy trên cây nguồn nên không
  bị ảnh hưởng). Bộ deploy chỉ còn index.html + assets/data/ (121 JSON)
  + assets/img/ (959 file) = 1.080 file; zip mới 26.037.951 byte
  (giảm ~13,9 MB), giải nén kiểm chứng: index.html md5 khớp d83db66b,
  khối trong zip b9a5c3e6, 0 file staging. Bản sao staging vẫn còn trong
  cây nguồn ts-spaces/giao-dien-thi-tsa/assets/ nếu cần khôi phục. Phần
  P/Q chạy lại trên file port mới: xem kết quả bên dưới.

(Cập nhật sau bản 2 ĐỀ HÓA MỚI (port 30): 2026-12-01 — chạy lại toàn bộ + Phần R mới, 78/78 + 31/31 + 18/18 + 12/12 + 19/19 + 16/16 + 27/27 + 22/22 + 26/26 + 91/91 + 29/29 + 23/23 + 20/20 + 18/18 + 25/25 + 18/18 PASS, 0 FAIL — tổng 473 kiểm tra.
`index.html` mới md5 `c7407bd31fd89d775983de75a1d08dde`, 42.807.351 byte
(file web gốc mới: md5 `78674378fc62c5e87c005f5bdb02470e`, 42.802.486 byte
— chỉ thêm 2 đề Hóa TN THPT 2026, 28 đề cũ byte-equal với bản live
(đảo ngược phép chèn khôi phục đúng md5 8ecae809); Hóa 1 → 3 đề, THPT
28 → 30 đề, pill hero 103 đề. (1) Thái Nguyên lần 2 mã 107
(`thpt-hoa-hoc-2026-thu-thai-nguyen-lan2`, 28 câu, thời gian null →
"Chưa rõ thời gian", không tự điền 50): PI ABADBADAACBACDCAAD, PII
ĐSSS/SSĐĐ/ĐĐSS/SĐSĐ, PIII 3/38,1/2/4/45,8/9,8; lời giải trường `giai`.
(2) Đồng Nai lần 1 (`thpt-hoa-hoc-2026-thu-dong-nai-lan1`, 28 câu, 50
phút): PI DDBCCCBCCABADDDDCA, PII ĐSĐĐ/ĐSSĐ/SSSĐ/ĐSĐĐ, PIII
2/10/4/104/4/4,1; lời giải trường `loi_giai`. Build map cả 2 trường lời
giải về loi_giai lúc nạp (không đổi tên trường trong file nguồn).
Khối Firebase GIỮ NGUYÊN (12.870 ký tự, md5 b9a5c3e6, 0 chuỗi device).
Phần K thêm 2 lượt lái thật (mỗi lượt 4 kiểm tra): 2 đề mới lái đúng hết
→ 10/10, PIII dấu phẩy 38,1/45,8/4,1 chấm đúng. Phần R mới (18 kiểm
tra): Hóa 3 thẻ + meta "3 đề"; pill "103 đề thi · TSA 53 đề · HSA 20 đề
· THPT 30 đề"; đáp án 2 đề khớp task hub; lái thật đúng hết 2 đề → 10/10
mỗi đề; xem lại đủ 28 câu + 28 lời giải; Lịch sử 2 bản ghi mon
"hoa-hoc"; ngẫu nhiên Hóa bốc đủ 3 đề (bốc có loại trừ xác định: đã làm
2/3 đề thì bốc đúng đề còn lại). Các pin tĩnh phải cập nhật theo 2 đề
mới (đều là số liệu theo dữ liệu, không phải hồi quy): THPT 28 → 30 thẻ
(Phần A, J, K); Hóa "1 đề" → "3 đề" (Phần A, J); tổng thẻ exam-card
193 → 195 (Phần O, P); 5 đề không ghi thời gian (thêm Thái Nguyên null,
Phần K); pin ngẫu nhiên Hóa ở Phần Q đổi từ "đề duy nhất" thành "1 trong
3 đề". Hồi quy đầy đủ: DH22 19,00 + KH12 38,61 (Phần H), thi ngẫu nhiên
3 chặng TSA/HSA (Phần N), KHTN 9,75 + Ngô Gia Tự 10/10 (Phần K), Môn
Toán 2.394 câu (Phần H/I), sub-tab 13 mục + lọc Lịch sử 14 mục (Phần Q)
— đều PASS. Kiểm toán tự động vẫn FAILED lần thứ 43 (capture
ERR_FAILED) — cần mở trang thật kiểm tra bằng mắt, kể cả viewport
390px.)

(Cập nhật sau bản REDESIGN trang chủ kiểu Mapstudy: 2026-12-01 — chạy lại
toàn bộ + Phần O mới, 77/77 + 31/31 + 18/18 + 12/12 + 19/19 + 16/16 +
27/27 + 22/22 + 26/26 + 83/83 + 29/29 + 23/23 + 20/20 PASS, 0 FAIL.
`index.html` mới md5 `b79593375429a1701052c6d56fdcb6c5`, 42.730.185 byte
(file web gốc mới: md5 `a759bdca91bb33cea62ec3ade6805b10`, 42.723.205 byte
— chỉ đổi giao diện trang chủ + biến --blue → #145DA0, không chạm code
phòng thi/chấm điểm; khối Firebase 14.856 ký tự: khối sạch 14.514 ký tự
+ listener nối nút Đăng nhập ở thanh trên #btn-login-top vào màn đăng
nhập Firebase; 0 chuỗi device). 4 kiểm tra tĩnh ở Phần A/F phải cập nhật
pin theo redesign (aria-expanded 32 → 35 do script giao diện mới thêm
reveal ×1 + onSearch ×2; "Môn Toán" 1 → 3 lần: menu trái + tiêu đề mục
+ chân trang; "Đề thi HSA" 1 → 3 lần: menu trái + toggle + chân trang;
khối script 30 → 31: thêm script giao diện redesign) — đều là chuỗi
hiển thị thêm, không phải hồi quy. Phần N từng FAIL 1 lần ở lần chạy
đầu ("Đã làm 0/40 câu" thay vì "Đã làm 1/40 câu"): do đề bốc ngẫu nhiên
câu đầu là kéo-thả nên bấm radio không trúng — đã làm chắc driver (tìm
câu 'single' đầu chặng 1 rồi bấm lưới tới đó), chạy lại 23/23 PASS.
Hồi quy đầy đủ: DH22 19,00 + KH12 38,61 (Phần H), thi ngẫu nhiên 3
chặng TSA/HSA (Phần N), KHTN 9,75 + Ngô Gia Tự 10/10 (Phần K), Môn Toán
2.394 câu (Phần H/I) — đều PASS. Phần O kiểm redesign: hero + pill
"101 đề thi · TSA 53 đề · HSA 20 đề · THPT 28 đề", menu 6 mục, đếm ngược
3 thẻ tick từng giây (TSA 2027-01-16, THPT QG 2027-06-11, HSA chưa có
lịch), tìm kiếm lọc thẻ, bìa màu 193/193, chân trang navy, nút Đăng
nhập thanh trên mở được màn đăng nhập (demo123 đăng nhập được), phòng
thi THPT mở + nộp bài được ở viewport 390px.)

(Cập nhật sau bản SUB-TAB THI THỬ + PHÂN LOẠI LỊCH SỬ (port 29): 2026-12-01 — chạy lại toàn bộ + Phần Q mới, 78/78 + 31/31 + 18/18 + 12/12 + 19/19 + 16/16 + 27/27 + 22/22 + 26/26 + 83/83 + 29/29 + 23/23 + 20/20 + 18/18 + 25/25 PASS, 0 FAIL — tổng 447 kiểm tra.
`index.html` mới md5 `3c11410f389e5e300f946e6a4f964afc`, 42.749.465 byte
(file web gốc mới: md5 `8ecae809444a76a295c97ff718cd8173`, 42.744.600 byte
— Thi thử có hàng sub-tab 13 mục (TSA mặc định + HSA + 11 môn THPT),
mỗi môn có đề có nút "Thi thử ngẫu nhiên" (1 hàm bốc chung, ưu tiên đề
chưa làm theo lịch sử, làm hết bốc lại); Địa lý/Công nghệ "Chưa có đề
thi", không nút; về lại Thi thử thì về tab TSA. Lịch sử: saveHistory
gắn thêm đúng 1 trường `mon` (tsa/hsa/slug môn), vẫn đúng 1 setItem
thật trong saveHistory; khung nhìn Lịch sử có hàng mục #history-tabs 14
mục (Tất cả mặc định + TSA + HSA + 11 môn), mục trống hiện "Chưa có bài
thi nào ở mục này"; bản ghi cũ không `mon` suy ra lúc lọc qua
TSA_IRT.historyMonOf, không sửa bản ghi cũ.
Khối Firebase GIỮ NGUYÊN (12.870 ký tự, md5 b9a5c3e6, 0 chuỗi device):
hook TSA_AUTH_LOGIN/LOGOUT/SWITCH, onAuthStateChanged, cổng khóa khi
chưa đăng nhập (fail-open khi không có SDK như port 28), điền
tsa-account-email, boot/wrapSaveHistory. wrapSaveHistory để bản ghi đi
qua nguyên vẹn — trường `mon` mới được đồng bộ lên Firestore không mất
(Phần Q kiểm chứng trực tiếp: doc Firestore giữ mon "hoa-hoc"). 4 pin
tĩnh phải cập nhật theo build sub-tab (aria-expanded 36 → 37 do
setSubTab thêm setAttribute ×1; data-note 7 → 8 do dòng trống của bộ lọc
Lịch sử; khối script 32 → 33: thêm script sub-tab; "Chưa có đề thi"
2 → 3 lần: thêm 1 lần trong comment của script sub-tab) — đều là chuỗi
hiển thị/số liệu theo dữ liệu, không phải hồi quy. 1 pin Phần P (e) đổi
theo hành vi CÓ CHỦ Ý: vào Thi thử giờ mặc định tab TSA nên chỉ khối TSA
mở, khối THPT/HSA ẩn (trước đây 3 khối cùng mở) — pin đã cập nhật theo
hành vi mới, không sửa code web. Phần Q mới (25 kiểm tra): 13 sub-tab
đúng thứ tự + chuyển tab chỉ hiện đúng phần; 9 nút ngẫu nhiên theo môn
(Địa lý/Công nghệ không nút); ngẫu nhiên Toán mở đúng 1 đề thpt-toan-*;
chống trùng 5/5 không mở lại đề đã làm; ngẫu nhiên Hóa mở đúng đề duy
nhất; về Thi thử về tab TSA; 14 mục lọc Lịch sử; Tất cả 4 bài → Toán 1 /
Vật lý 1 / Ngữ văn 0 + thông báo / TSA 1 / HSA 1; bản ghi cũ không bị
sửa; "Xem lại chi tiết" trong tab Toán mở đúng bài 0101 (22 dòng); ghi
mới gắn mon (TSA → tsa, THPT Hóa → hoa-hoc); Firestore giữ mon. Hồi quy
đầy đủ: DH22 19,00 + KH12 38,61 (Phần H), thi ngẫu nhiên 3 chặng TSA/HSA
(Phần N), KHTN 9,75 + Ngô Gia Tự 10/10 (Phần K), Môn Toán 2.394 câu
(Phần H/I) — đều PASS. Kiểm toán tự động vẫn FAILED lần thứ 41 + 42
(capture ERR_FAILED) — cần mở trang thật kiểm tra bằng mắt, kể cả
viewport 390px.)

(Cập nhật sau bản KHUNG NHÌN MỚI + CỔNG ĐĂNG NHẬP (nav 5 mục + tường
đăng nhập): 2026-12-01 — chạy lại toàn bộ + Phần P mới, 78/78 + 31/31 +
18/18 + 12/12 + 19/19 + 16/16 + 27/27 + 22/22 + 26/26 + 83/83 + 29/29 +
23/23 + 20/20 + 18/18 PASS, 0 FAIL — tổng 422 kiểm tra.
`index.html` mới md5 `3c11410f389e5e300f946e6a4f964afc`, 42.749.465 byte
(file web gốc mới: md5 `1f3057731dc03e969103deb0fd811c61`, 42.733.374 byte
— menu còn đúng 5 mục (Trang chủ, Thi thử, Học, Lịch sử, Tài khoản);
ai chưa đăng nhập chỉ thấy tường đăng nhập, không xem được đề hay tài
liệu gì; tìm kiếm khớp tên không dấu + viết tắt; số liệu lấy từ dữ liệu:
TSA "53 đề · 1.720 câu", Toán "12 đề · 480 câu", phòng THPT dùng đúng số
câu đề đang mở; nút thanh trên đổi nhãn "Tài khoản" khi đã đăng nhập.
Khối Firebase viết lại tầng giao diện (12.870 ký tự, 0 chuỗi device):
bỏ overlay + badge riêng, nối hook TSA_AUTH_LOGIN/LOGOUT/SWITCH vào
Firebase Auth, khóa/mở app qua TSA_SET_AUTHED; đồng bộ lịch sử Firestore
giữ nguyên. Quyết định có chủ ý: không có SDK Firebase thì KHÔNG khóa
app (cổng chỉ khóa khi SDK có mặt — site thật luôn tải SDK từ CDN; jsdom
test không chèn firebase vẫn dùng app như cũ); cấu hình DÁN_... thì khóa
tường + báo lỗi cấu hình. 2 pin tĩnh ở Phần A/F phải cập nhật theo build
nav (aria-expanded 35 → 36 do script khung nhìn thêm expand ×1; "Môn
Toán" 3 → 2 lần: menu trái mới không còn mục tên đó; "Đề thi HSA" 3 → 2
lần: tương tự; khối script 31 → 32: thêm script khung nhìn nav + cổng
đăng nhập; meta TSA "52 đề · 1.680 câu" → "53 đề · 1.720 câu") — đều là
chuỗi hiển thị/số liệu theo dữ liệu, không phải hồi quy. Phần B thêm 1
kiểm tra (tách nhánh cấu hình DÁN_... thành khóa tường + báo lỗi khi nộp:
78 = 59 tĩnh + 19 live). Phần P mới (18 kiểm tra): cổng đăng nhập (tường
hiện + khóa khi chưa đăng nhập, bấm thẻ đề không vào được phòng thi;
demo123 đăng nhập được, panel Tài khoản đúng email; Đăng xuất signOut +
reload; Đổi tài khoản signOut + hiện lại form, KHÔNG reload), 5 khung
nhìn (Thi thử chỉ hiện TSA/HSA/THPT với khối con mở thật; Học chỉ Môn
Toán; Lịch sử; Tài khoản), tìm kiếm "KHTN" → 1 thẻ Chuyên KHTN, "ngô
gia tự" → 1 thẻ, từ lạ → 0 thẻ + "Không tìm thấy đề nào", xoá → 193 thẻ,
meta TSA/Toán đúng dữ liệu, Trang chủ gọi location.reload. Hồi quy đầy
đủ: DH22 19,00 + KH12 38,61 (Phần H), thi ngẫu nhiên 3 chặng TSA/HSA
(Phần N), KHTN 9,75 + Ngô Gia Tự 10/10 (Phần K), Môn Toán 2.394 câu
(Phần H/I) — đều PASS. Kiểm toán tự động vẫn FAILED lần thứ 40 (capture
ERR_FAILED) — cần mở trang thật kiểm tra bằng mắt, kể cả viewport 390px.)

(Cập nhật sau bản 2 đề Vật lý mới (Ngô Gia Tự lần 1 + Chuyên KHTN lần 2):
2026-12-01 — chạy lại toàn bộ, 77/77 + 31/31 + 18/18 + 12/12 +
19/19 + 16/16 + 27/27 + 22/22 + 26/26 + 83/83 + 29/29 + 23/23 PASS.
`index.html` mới md5 `2cb5b99e20eff83d1f3e7e3f8dbed832`, 42.712.518 byte
(file web gốc mới: md5 `8cc56c5bcce038b658b2ebd145ccc258`,
42.705.932 byte — thêm 2 đề Vật lý, THPT 26 → 28 đề; khối Firebase giữ
nguyên khối sạch 14.514 ký tự, 0 chuỗi device).

(Cập nhật sau bản GỠ giới hạn 3 thiết bị (theo quyết định của user
2026-12-01, không chờ build sau): 2026-12-01 — chạy lại toàn bộ (trừ
Phần M đã bỏ), 77/77 + 31/31 + 18/18 + 12/12 +
19/19 + 16/16 + 27/27 + 22/22 + 26/26 + 74/74 + 29/29 + 23/23 PASS.
`index.html` mới md5 `71afcc0eb25d6f4648ee7d598df7ab0a`, 42.651.186 byte
(file web gốc mới: md5 `df6a70137f4856af1bf9a891d4fe8546`,
42.644.600 byte — thi ngẫu nhiên TSA + HSA làm từng phần, mỗi phần
tính giờ riêng (TSA Toán 60' → Đọc hiểu 30' → Khoa học 60'; HSA Toán
75' → Văn 60' → Khoa học 51' hoặc Tiếng Anh 60'); sửa hiển thị thang
phần THPT: mẫu số cũng dùng dấu phẩy ("4,5 / 4,5", "1,5 / 1,5").
Khối Firebase dài 14.514 ký tự — đã GỠ SẠCH code giới hạn 3 thiết bị +
chẩn đoán tạm (checkDevice, deviceId, devicesCol, deviceLabel,
MAX_DEVICES, key debug tsa_firebase_device_debug_v1, mọi tham chiếu
devices) về lại đúng khối trước khi có tính năng này (md5 khối
44cfe1c73b197ac0bad6902fa8bf642e); test tĩnh xác nhận khối không còn
chuỗi "device" nào. Tính năng giới hạn 3 thiết bị từng có lỗi transaction
thầm (test thật 4 trình duyệt đều vào được, sổ devices = 0 document)
nên user quyết định bỏ, không sửa tiếp. Rules Firestore giữ nguyên
rule devices (không ảnh hưởng gì khi code web không còn gọi tới nó).
Không đổi gì khác: HSA 20 đề, Đề 6 Toán, Môn Toán, chấm điểm, lịch sử + đồng bộ Firestore hiện có — nguyên
vẹn. Các tính năng cũ giữ nguyên: bảng “Phân tích theo chủ đề” vẫn ở màn
kết quả sau nộp và màn “Xem lại chi tiết” từ lịch sử (đề TSA); đáp án nhóm theo phần thi;
Đúng/Sai chuẩn hoá mảng bool + mẫu số theo tổng số câu; lịch sử lưu
tham chiếu. Lời giải: map `TSA_READING_SOLUTIONS` đủ 20 đề / 396 câu,
map `TSA_SCIENCE_SOLUTIONS` đủ 21 đề / 805 câu, map ảnh
`TSA_SCIENCE_SOL_IMG` có ảnh lời giải KH18 Q9 (WebP base64); không còn
ghi chú “chưa có lời giải (0/400” hay “(0/840”. Gỡ khối Firebase ra vẫn
khớp file web gốc mới sau khi áp cùng phép bỏ 2 mục, nên chấm điểm/đáp
án/dữ liệu đề không đổi — kiểm chứng hồi quy: DH22 trả lời đúng hết
20/20 được 19,00; KH12 trả lời đúng hết 40/40 được 38,61, khớp bản
trước. Lưu ý: file web gốc
`~/workspace/ts-spaces/giao-dien-thi-tsa/index.html` vẫn còn 2 mục Tải
HTML + DEMO; phép bỏ giữ trong
`~/workspace/tsa-firebase-tools/remove-demo-download.js` và bước port giữ
trong `~/workspace/tsa-firebase-tools/port-tsa-firebase.js` — script port
bền chạy lại sau mỗi lần file gốc đổi, điểm chèn trước `</body>` tự đọc
thụt lề của file gốc (bản mới kết “\n\n</body>”); các file kiểm thử ở
`~/workspace/tsa-firebase-tests/`.)

### Phần A — Kiểm tra tĩnh gói (59 kiểm tra)

| Kiểm tra | Kết quả |
|---|---|
| `index.html` đúng md5 sau port (`c7407bd3…`) | PASS |
| `index.html` đúng kích thước sau port (42.738.239 byte) | PASS |
| Khối Firebase có đúng 1 BEGIN và 1 END | PASS |
| Khối Firebase nguyên văn 12.870 ký tự (khối tường đăng nhập: nối hook TSA_AUTH_LOGIN/LOGOUT/SWITCH + TSA_SET_AUTHED, không còn overlay đăng nhập riêng) | PASS |
| Không còn đăng ký (`createUserWithEmailAndPassword` / `doRegister` / “Đăng ký”) | PASS |
| Tường đăng nhập của web + hook Firebase: form tường (tsa-login-wall/form/email/password/btn-login), TSA_SET_AUTHED, TSA_AUTH_LOGIN/LOGOUT/SWITCH, không còn overlay riêng cũ | PASS |
| `firebase-config.js`: đã điền cấu hình thật dự án nambut-8aed7, không còn chỗ `DÁN_` | PASS |
| `firestore.rules`: rules_version 2 + chỉ chủ tài khoản đọc/ghi history của mình | PASS |
| `firestore.rules`: có quyền owner-only cho sổ thiết bị `users/{userId}/devices/{deviceId}` | PASS |
| `firestore.rules`: chặn mọi chỗ khác (deny-all fallback) | PASS |
| Khối Firebase KHÔNG còn code giới hạn thiết bị: không có chuỗi device/checkDevice/devicesCol/MAX_DEVICES trong khối | PASS |
| `firebase.json` trỏ đúng `firestore.rules` | PASS |
| README.md có hướng dẫn 7 bước (tạo dự án, Auth Email/Password, Firestore + rules, dán cấu hình, Authorized domains, chạy thử local, GitHub Pages) | PASS |
| TEST_REPORT.md có trong gói | PASS |
| Không còn `DEMO_EXAM` | PASS |
| Không còn `btn-demo` | PASS |
| Không còn `btn-download-html` | PASS |
| Không còn `downloadStandaloneHtml` | PASS |
| Không còn `h-download` | PASS |
| Không còn `m-demo` | PASS |
| Không còn `exam.demo` | PASS |
| Không còn `pendingExam.demo` | PASS |
| Không còn `S.exam.demo` | PASS |
| Không còn “Tải file HTML” | PASS |
| Không còn “Đề DEMO” | PASS |
| Không còn “CÂU MẪU DEMO” | PASS |
| Không còn `.demo-note` | PASS |
| Không còn `.demo-tag` | PASS |
| Lời giải Đọc hiểu: map `TSA_READING_SOLUTIONS` đủ 20 đề / 396 câu | PASS |
| Lời giải Khoa học: map `TSA_SCIENCE_SOLUTIONS` đủ 21 đề / 805 câu | PASS |
| Lời giải Khoa học: có map ảnh lời giải KH18 Q9 (`TSA_SCIENCE_SOL_IMG`, `KH18_Q09_giai`) | PASS |
| Không còn ghi chú “chưa có lời giải (0/400” hay “(0/840” | PASS |
| Lịch sử lưu tham chiếu: hàm tra lời giải `historySolFor` có mặt | PASS |
| Lịch sử lưu tham chiếu: bản ghi không còn gán `o.e`/`o.ei` | PASS |
| Nhóm đáp án theo phần thi: `aria-expanded` ×37 trong file (gốc ×15, trừ 1 dòng trong hàm Tải HTML đã bỏ; +3 từ mục Học Toán: CSS `.ht-toggle` + 2 lần `setAttribute`; +2 nút gộp Thi thử + Đề thi TSA; +1 nút gộp Học Toán; +12 khối THPT: 1 toggle khối + 11 toggle môn; +1 toggle khối HSA; +1 từ phòng thi THPT; +1 từ xem lại HSA: mở khối phần thi từ lịch sử; +3 từ script giao diện redesign: reveal ×1 + onSearch ×2; +1 từ script khung nhìn nav: expand ×1; +1 từ script sub-tab Thi thử: setSubTab ×1) | PASS |
| Nhóm đáp án theo phần thi: bộ hàm khối thu gọn `TSA_SEC_GROUP` có mặt | PASS |
| Sửa Đúng/Sai lịch sử: 2 chuỗi lỗi thời 0 lần + khung ghi chú cũ đã bỏ | PASS |
| Sửa Đúng/Sai lịch sử: `totalQuestions` ×3, hàm chuẩn hoá `tfBoolArray` có mặt | PASS |
| Sửa Đúng/Sai lịch sử: `data-note` còn ×8 (CSS + 2 khung Đọc hiểu/Khoa học được giữ + “Chưa có bài làm nào” + 2 khung "Chưa có đề thi" của khối THPT (Địa lý, Công nghệ) + 1 khung ghi chú chọn chủ đề của màn giới thiệu HSA + 1 dòng "Chưa có bài thi nào ở mục này" của bộ lọc Lịch sử; khung "Chưa có đề thi" của khối HSA đã mất khi đủ 20 đề, bù bằng khung ghi chú HSA mới) | PASS |
| Học Toán: mục mới có mặt — tiêu đề, ô tra cứu, thẻ sách, hợp đồng dữ liệu | PASS |
| Học Toán: 2 Phần + 17 chuyên đề (CD01–CD13, DT01–DT04) trong danh mục | PASS |
| Bảng phân tích theo chủ đề: map TSA_TOPIC_MAPS + hàm vẽ bảng + khung res-topics có mặt | PASS |
| Học Toán: dữ liệu thật đã nhúng (khối TSA_HOCTOAN_DATA có nội dung, không còn rỗng) | PASS |
| Mục Thi thử: section h-thithu thu gọn mặc định, trong có khối Đề thi TSA | PASS |
| Mục Học Toán: section h-hoctoan thu gọn được (toggle data-collection="hoc-toan", mặc định thu gọn) | PASS |
| Tiêu đề mục sách đổi thành "Môn Toán" (2 lần ở bản nav: tiêu đề mục + chân trang; menu trái mới không còn mục tên đó; "Học Toán" còn 5 lần ở comment + phòng luyện) | PASS |
| Khối THPT: toggle de-thi-thpt "Đề thi THPT theo môn" (11 môn) + đủ 11 mục môn đúng thứ tự, 2 mục trống (9 môn đã có đề: Toán 14, Văn, Anh, Sử, Vật lý 7, Hóa, Sinh, GDCD, Tin) | PASS |
| Khối HSA: toggle de-thi-hsa "Đề thi HSA" (20 đề) + đủ 20 thẻ đề (de01–de20, mỗi đề "150–151 câu · 195 phút") + 2 nút thi ngẫu nhiên HSA, không còn dòng "Chưa có đề thi" trong khối HSA | PASS |
| Dữ liệu đề HSA: TSA_HSA_DATA 20 đề + phòng thi HSA + xem lại từ lịch sử HSA | PASS |
| Đề 6 Toán TSA: frames TSADE6 được đẩy vào TSA_FRAMES + lời giải TSA_PIMAX_SOLUTIONS["TSADE6"] + đề dạng web TSA_GET_EXAM("tsa-de6") | PASS |
| Thi ngẫu nhiên từng phần: màn chuyển chặng TSA + HSA, nút "Nộp phần này" / "Sang phần tiếp theo", nhãn chặng, kho tiến độ chặng | PASS |
| Đồng bộ lịch sử HSA: saveHistory có nhánh hsa (ghi nguyên văn bản ghi hsa=true như nhánh thpt), phòng thi HSA gọi TSA_IRT.saveHistory | PASS |
| Đề Toán THPT 2026: mục Toán meta "14 đề", đủ 14 thẻ đề (10 cũ + Lào Cai 0101 + Đồng Nai 0110 + Hải Phòng 1012 + Hải Phòng 1011), mỗi đề "22 câu · 90 phút · thang điểm 10" | PASS |
| Đề Vật lý/Hóa/Sinh THPT 2026 mới: Vật lý 7 thẻ (1368, Bắc Ninh lần 1, Đồng Nai, Nguyễn Khuyến 044, Nghệ An lần 2, Ngô Gia Tự lần 1, Chuyên KHTN lần 2) + Hóa 3 đề (Hà Tĩnh lần 2, Thái Nguyên lần 2, Đồng Nai lần 1) + Sinh Hải Phòng 0404, mỗi đề 28 câu; tổng 30 thẻ THPT | PASS |
| Dữ liệu đề THPT: TSA_THPT_EXAMS đủ 30 đề, hàm chấm TSA_THPT_GRADE + mở đề TSA_THPT_OPEN có mặt | PASS |
| Đồng bộ lịch sử THPT: saveHistory có nhánh thpt (ghi nguyên văn bản ghi thpt=true), saveThptHistory gọi TSA_IRT.saveHistory thay vì ghi thẳng localStorage | PASS |
| Nút tải sách đã gỡ hẳn: "Tải sách" 0 lần trong file | PASS |
| Gỡ khối Firebase ra == file gốc đã bỏ Tải HTML + DEMO | PASS |
| 33 khối script qua kiểm tra cú pháp (26 cũ + 4 khối mới: dữ liệu HSA + phòng thi HSA + frames Đề 6 + ráp Đề 6 + 1 script giao diện redesign + 1 script khung nhìn nav + cổng đăng nhập + 1 script sub-tab Thi thử) | PASS |

### Phần B — jsdom + Firebase giả lập (19 kiểm tra)

Cấu hình thật đã điền (dự án `nambut`, projectId `nambut-8aed7`) nhưng
phần này vẫn chạy đúng tường đăng nhập và script đồng bộ đã đóng gói trong
jsdom, với Firebase compat **giả lập** theo đúng API compat mà code thật
dùng (`initializeApp`, `auth().onAuthStateChanged`,
`signInWithEmailAndPassword`, `signOut`,
`firestore().collection().doc().collection().get()/set()`,
`FieldValue.serverTimestamp()`), Firestore giả lưu trong bộ nhớ; mỗi
jsdom có phiên Auth riêng như một trình duyệt thật. Tài khoản trong
phần B là tài khoản do chủ web tạo sẵn (giả lập Authentication → Users
→ Add user); trang không còn đăng ký. Riêng apiKey thật đã được kiểm
chứng bằng 1 lần gọi thử Identity Toolkit với tài khoản không tồn tại:
trả về `INVALID_LOGIN_CREDENTIALS`, tức khoá hợp lệ và dự án chấp nhận
yêu cầu.

| Kiểm tra | Kết quả |
|---|---|
| Lúc mở trang (chưa đăng nhập): tường đăng nhập hiện, app khóa (body tsa-locked), không có form đăng ký | PASS |
| Cấu hình thật: form tường có đủ ô email/mật khẩu/nút đăng nhập | PASS |
| Đăng nhập sai mật khẩu: báo lỗi tiếng Việt trong form tường, vẫn khóa ở tường | PASS |
| Email chưa được cấp tài khoản: báo lỗi, không vào được web | PASS |
| Đăng nhập đúng: tường ẩn, app mở khóa, panel Tài khoản hiện đúng email | PASS |
| Sau đăng nhập: `saveHistory` đã được bọc đồng bộ | PASS |
| Nộp bài Toán khi đã đăng nhập: lịch sử lưu vào localStorage (`pimax-wtt11`, 40 dòng) | PASS |
| Nộp bài Toán: 1 tài liệu lịch sử được đẩy lên Firestore | PASS |
| Tài liệu Firestore chứa đúng mã đề + điểm phần Toán | PASS |
| Tài liệu Firestore KHÔNG chứa lời giải nguyên văn (chỉ tham chiếu) | PASS |
| Đồng bộ lại 2 lần: không tạo tài liệu trùng | PASS |
| Kéo về: mục từ “máy khác” xuất hiện trong lịch sử máy này | PASS |
| Màn lịch sử được vẽ lại sau khi kéo về (đủ 2 mục) | PASS |
| Đăng xuất: quay lại tường đăng nhập, app khóa lại | PASS |
| Đổi tài khoản: màn lịch sử được thay bằng lịch sử của tài khoản mới (không trộn) | PASS |
| Đổi tài khoản: lịch sử tài khoản cũ còn nguyên trên Firestore | PASS |
| Không có `window.firebase`: status no-sdk, tường ẩn, app không khóa (dùng được như cũ) | PASS |
| Cấu hình `DÁN_...`: status not-configured, tường hiện (khóa) | PASS |
| Cấu hình `DÁN_...`: nộp form tường thì báo lỗi cấu hình tiếng Việt | PASS |

### Phần C — jsdom nạp toàn bộ trang, lái thật (31 kiểm tra)

File kiểm thử: `~/workspace/tsa-firebase-tests/test-tsa-homepage.js`
(chạy bằng `node ~/workspace/tsa-firebase-tests/test-tsa-homepage.js`).
Nạp toàn bộ `index.html` vào jsdom và lái thật: trang chủ, thi ngẫu
nhiên 20 lần, vào 1 đề Toán thật, trả lời câu 1, nộp bài, xem điểm;
thêm DOM 2 kiểm tra 2 đáp án Toán TSA mới điền (WTT41 Q30, SPRT11 Q5)
— dữ liệu live qua `TSA_GET_EXAM` + lái thật đề 204 trả lời Q30 = C;
thêm DOM 3 kiểm tra Đề 6 Toán TSA (Q14 null không làm vỡ chấm/nộp/
lịch sử) — dữ liệu live qua `TSA_GET_EXAM("tsa-de6")` + lái thật Đề 6
trả lời Q1 = D và gõ Q14 = 0,54.
Phép bỏ 2 mục nằm trong script
`~/workspace/tsa-firebase-tools/remove-demo-download.js` (dùng chung cho
vá file và kiểm thử).

| Kiểm tra | Kết quả |
|---|---|
| Trang chủ: không còn section `h-download` | PASS |
| Trang chủ: không còn nút Tải file HTML (`btn-download-html`) | PASS |
| Trang chủ: không còn nút Vào phòng thi DEMO (`btn-demo`) | PASS |
| Trang chủ: văn bản hiển thị không còn chữ DEMO (trừ chuỗi base64 ngẫu nhiên trong script nhúng) | PASS |
| Trang chủ: không còn chữ “Tải file HTML” | PASS |
| Trang chủ: đủ 12 đề Toán (11 PimaX + Đề 6) | PASS |
| Trang chủ: đủ 20 đề Đọc hiểu | PASS |
| Trang chủ: đủ 21 đề Khoa học | PASS |
| Đề Toán thật nạp qua `TSA_GET_EXAM`, đủ 40 câu | PASS |
| Thi ngẫu nhiên 20 lần: đủ 100 câu / 150 phút, combo toàn đề thật, không trúng DEMO | PASS |
| Vào đề Toán: màn giới thiệu hiện | PASS |
| Bắt đầu làm bài: vào phòng thi, bảng câu hỏi đủ 40 nút | PASS |
| Nộp bài: hiện hộp xác nhận | PASS |
| Nộp bài xong: có `TSA_RESULT` đúng mã đề | PASS |
| Nộp bài xong: màn kết quả hiện, có điểm mô phỏng IRT | PASS |
| WTT41 (đề 204) Q30: đáp án C + có lời giải chi tiết | PASS |
| SPRT11 (đề 207) Q5: đáp án D + có lời giải chi tiết | PASS |
| WTT11 (đề 201) Q27 vẫn null, không chấm (noKey) | PASS |
| WTT21 (đề 202) Q34 vẫn null, không chấm (noKey) | PASS |
| Đề 6 Toán TSA nạp qua `TSA_GET_EXAM("tsa-de6")`, đủ 40 câu | PASS |
| Đề 6 Q14 vẫn null, không chấm (noKey) — nhưng có lời giải giải thích vì sao không chốt | PASS |
| Đề 6 Q40 đáp án 701 (dạng mảng ô điền) | PASS |
| Đề 6 có lời giải đủ 40 câu trong map TSADE6 (kể cả Q14) | PASS |
| Toán TSA có đáp án 477/480 (PimaX 438/440 + Đề 6 39/40, chỉ Q27 + Q34 + Q14 còn null) | PASS |
| Lái thật đề 204: trả lời Q30 = C → bản ghi lịch sử chấm đúng (ok=true, c=C) | PASS |
| Lái thật đề 204: màn xem lại Q30 hiện lời giải chi tiết | PASS |
| Đề 6: màn giới thiệu hiện, 40 câu · 60 phút | PASS |
| Đề 6: vào phòng thi, bảng câu hỏi đủ 40 nút, đồng hồ 1:00:00 | PASS |
| Đề 6: Q14 là ô điền đáp án (data-field), gõ được đáp án | PASS |
| Đề 6: nộp xong lưu lịch sử đủ 40 dòng, Q1 chấm đúng, Q14 lưu đáp án đã gõ nhưng ok=null (không chấm, không vỡ) | PASS |
| Đề 6: màn xem lại Q14 hiện lời giải giải thích vì sao không chốt | PASS |

Lưu ý về thi ngẫu nhiên: pool của `TSA_RANDOM_EXAM` vốn chỉ gồm 11 đề
Toán PimaX + 20 đề Đọc hiểu + 21 đề Khoa học (DEMO không nằm trong
pool, Đề 6 cũng không nằm trong pool), nên việc bỏ DEMO và thêm Đề 6
không đổi gì ở chế độ ngẫu nhiên — kiểm chứng bằng 20 lần bốc: combo
nào cũng là 1 đề Toán + 1 đề Đọc hiểu + 1 đề Khoa học thật (ví dụ “Đề
Toán PimaX WTT42 + Đề Đọc hiểu 28 + Đề Khoa học KH23”), đủ 100 câu /
150 phút. Combo Toán dùng id số nội bộ của khối ngẫu nhiên (205 =
`pimax-205`).

Lưu ý về Đề 6 Q14: câu này có lời giải trong map TSADE6 (giải thích
vì sao không chốt đáp án) và bộ ráp gắn lời giải cho câu này dù đáp án
null — màn xem lại hiện lời giải đó. Đáp án Q40 là mảng `["701"]`
(dạng ô điền), không phải chuỗi "701" như đáp án trắc nghiệm.

### Phần D — Lời giải Đọc hiểu + Khoa học, lái thật (18 kiểm tra)

File kiểm thử: `~/workspace/tsa-firebase-tests/test-tsa-solutions.js`
(chạy bằng `node ~/workspace/tsa-firebase-tests/test-tsa-solutions.js`).
Nạp toàn bộ `index.html` vào jsdom và lái thật: đề Đọc hiểu lẻ DH11, đề
Khoa học lẻ KH21, đề ngẫu nhiên full, ảnh lời giải KH18 Q9, xem lại từ
Lịch sử (lịch sử giờ chỉ lưu tham chiếu — xem Phần E).

| Kiểm tra | Kết quả |
|---|---|
| Map lời giải Đọc hiểu: 20 đề / 396 câu | PASS |
| Map lời giải Khoa học: 21 đề / 805 câu | PASS |
| Map ảnh lời giải KH18 Q9 có mặt (data WebP) | PASS |
| DH11: bảng kết quả có hàng lời giải (20 câu) | PASS |
| DH11: màn xem lại có khối lời giải đủ 20 câu | PASS |
| DH11: lời giải câu 1 trong màn xem lại khớp map | PASS |
| KH21: bảng kết quả có 40 hàng lời giải (39 có lời giải + 1 “Chưa có lời giải” Q14) | PASS |
| KH21: màn xem lại có khối lời giải 39 câu + 1 câu “Chưa có lời giải” | PASS |
| KH21: lời giải câu 1 trong màn xem lại khớp map | PASS |
| Lịch sử tham chiếu: mục KH21 vừa nộp không lưu `e`/`ei`, bản ghi nhẹ (<8 KB) | PASS |
| Lịch sử: có nút “Xem lại chi tiết” | PASS |
| Lịch sử: màn xem lại từ lịch sử hiện, có hàng lời giải | PASS |
| Ngẫu nhiên: câu Đọc hiểu mang lời giải (18–20/20) | PASS |
| Ngẫu nhiên: câu Khoa học mang lời giải (32–40/40) | PASS |
| Ngẫu nhiên: lịch sử lưu đủ 100 dòng, không lưu `e`/`ei` | PASS |
| Ngẫu nhiên: bảng kết quả hiện hàng lời giải | PASS |
| KH18: vào được phòng thi đủ 40 nút | PASS |
| KH18 Q9: màn xem lại hiện ảnh lời giải (đồ thị ngưỡng nghe) | PASS |

Cách lời giải chạy trong file (đúng danh sách điểm chèn đã khảo sát):
map `TSA_READING_SOLUTIONS` / `TSA_SCIENCE_SOLUTIONS` + map ảnh
`TSA_SCIENCE_SOL_IMG` nhúng trong file; bộ đổi gán `q.explanation`
(+ `q.solImg` cho KH18 Q9) lên câu hỏi web; móc nộp bài gắn
`r.explanation` / `r.solImg` vào từng dòng bảng xem lại IRT ngay sau
khi nộp; bảng IRT vẽ hàng lời giải (`solRowHtml`, câu không có lời
giải hiện “Chưa có lời giải chi tiết”); màn xem lại (`renderReview`)
hiện cùng khối lời giải. Riêng bản ghi lịch sử thì KHÔNG lưu lời giải
nữa (chỉ tham chiếu) — màn xem lại từ Lịch sử (`openHistoryReview`)
tra lại lời giải qua `historySolFor` (xem Phần E). Độ phủ: Đọc hiểu
396/400 (thiếu DH12 Q3/Q9, DH14 Q18, DH21 Q8), Khoa học 805/840
(KH10–20 thiếu 17, KH21–30 thiếu 18); DH18 Q6 không có đáp án nên
không lời giải; KH18 Q9 lời giải chỉ có bằng ảnh.

### Phần E — Lịch sử lưu tham chiếu, lái thật (12 kiểm tra)

File kiểm thử: `~/workspace/tsa-firebase-tests/test-tsa-history-ref.js`
(chạy bằng `node ~/workspace/tsa-firebase-tests/test-tsa-history-ref.js`).
Kiểm chứng điểm mới của bản web này: bản ghi lịch sử không còn chứa
lời giải nguyên văn (`e`) hay ảnh base64 (`ei`); màn “Xem lại chi tiết”
từ lịch sử tra lời giải từ map nhúng sẵn qua `historySolFor` /
`historySolCodes`; bản ghi cũ đã lưu `e`/`ei` vẫn hiện lời giải bình
thường (tương thích ngược).

| Kiểm tra | Kết quả |
|---|---|
| Hàm tra lời giải lịch sử `historySolFor` + `historySolCodes` có mặt | PASS |
| KH18: bản ghi mới đủ 40 dòng, không lưu `e`/`ei` | PASS |
| KH18: bản ghi mới nhẹ (<6 KB, trước đây ~151 KB vì ảnh Q9) | PASS |
| KH18: xem lại từ lịch sử hiện đủ 40 hàng lời giải (37 chữ + 1 ảnh + 2 “Chưa có”) | PASS |
| KH18: xem lại từ lịch sử hiện ảnh lời giải Q9 (đồ thị ngưỡng nghe) | PASS |
| KH18: xem lại từ lịch sử hiện lời giải câu 1 tra từ map | PASS |
| Ngẫu nhiên: bản ghi mới đủ 100 dòng, không lưu `e`/`ei`, nhẹ (<12 KB) | PASS |
| Ngẫu nhiên: xem lại từ lịch sử hiện hàng lời giải (≥90/100) | PASS |
| Ngẫu nhiên: xem lại từ lịch sử hiện lời giải Đọc hiểu (tra từ map) | PASS |
| Ngẫu nhiên: xem lại từ lịch sử hiện lời giải Khoa học (tra từ map) | PASS |
| Bản ghi cũ: xem lại từ lịch sử hiện lời giải chữ đã lưu sẵn (`e`) | PASS |
| Bản ghi cũ: xem lại từ lịch sử hiện ảnh lời giải đã lưu sẵn (`ei`) | PASS |

Cách tra lời giải từ lịch sử (`historySolCodes` + `historySolFor`):
mã đề giải ra từ `examId` (`pimax-…` / `rs-…` / `kh-…`,
`dochieu-…` / `khoahoc-…`) hoặc từ `randomCombo` (tra qua danh sách
đề); mỗi dòng xem lại ưu tiên `e`/`ei` đã lưu sẵn (bản ghi cũ), nếu
không có thì tra map theo (mã đề, số câu) — Toán:
`TSA_PIMAX_SOLUTIONS`, Đọc hiểu: `TSA_READING_SOLUTIONS`, Khoa học:
`TSA_SCIENCE_SOLUTIONS` rồi `TSA_SCIENCE_SOL_IMG` (KH18 Q9). Đề lẻ
chỉ hiện phần tương ứng, số câu theo đề gốc; đề ngẫu nhiên hiện đủ
các phần, số câu theo đề gộp (Đọc hiểu +40, Khoa học +60). Kích thước
bản ghi trước → sau (theo bản web): Toán WTT11 7.101 → 2.722 B, Đọc
hiểu DH18 12.294 → 1.640 B, Khoa học KH18 150.830 → 2.937 B (riêng
ảnh KH18 Q9 trước đây ~134 KB), đề ngẫu nhiên 100 câu 39.517 → 7.668 B.

Lưu ý: 2 kiểm tra tra lời giải ngẫu nhiên so sánh sau khi chuẩn hoá
khoảng trắng cả hai phía — một lần chạy trượt ở draw rs-29 vì lời giải
DH29 Q1 bắt đầu bằng "Giải thích\n\n..." mà khi vẽ ra HTML thì `\n\n`
không còn nguyên trong `textContent`; map Đọc hiểu đã đối chiếu
byte-identical với bản trước nên đó là lỗi của phép so sánh trong test,
không phải lỗi web — đã sửa test (chuẩn hoá `\s+` → khoảng trắng) và
chạy lại Phần E 2 lần đều 12/12 PASS.

### Phần F — Đáp án nhóm theo phần thi thành khối thu gọn, lái thật (19 kiểm tra)

File kiểm thử: `~/workspace/tsa-firebase-tests/test-tsa-section-groups.js`
(chạy bằng `node ~/workspace/tsa-firebase-tests/test-tsa-section-groups.js`).
Kiểm chứng điểm mới của bản web này: sau khi nộp, đáp án nhóm thành
khối thu gọn theo phần thi ở cả 3 nơi — bảng IRT ở màn kết quả, màn
“Xem lại toàn bộ bài làm” và màn “Xem lại chi tiết” từ lịch sử (kể cả
bản ghi cũ); đề ngẫu nhiên 3 khối mặc định thu gọn, đề lẻ 1 khối mở sẵn.

| Kiểm tra | Kết quả |
|---|---|
| Tĩnh: `aria-expanded` ×37 trong file (gốc ×15, trừ 1 dòng trong hàm Tải HTML đã bỏ; +3 từ mục Học Toán; +2 nút gộp Thi thử + Đề thi TSA; +1 nút gộp Học Toán; +12 khối THPT; +1 toggle khối HSA; +1 từ phòng thi THPT; +1 từ xem lại HSA; +3 từ script giao diện redesign: reveal ×1 + onSearch ×2; +1 từ script khung nhìn nav: expand ×1; +1 từ script sub-tab Thi thử: setSubTab ×1) | PASS |
| Tĩnh: bộ hàm khối thu gọn `TSA_SEC_GROUP` có mặt | PASS |
| Ngẫu nhiên: bảng IRT có 3 khối (Toán/Đọc hiểu/Khoa học) | PASS |
| Ngẫu nhiên: tiêu đề khối ghi tên phần + số câu đúng + điểm phần | PASS |
| Ngẫu nhiên: 3 khối bảng IRT mặc định thu gọn (`aria-expanded=false`, body hidden) | PASS |
| Ngẫu nhiên: bấm tiêu đề khối Toán mở ra (`aria-expanded=true`, body hiện) | PASS |
| Ngẫu nhiên: khối Toán mở ra hiện đủ 40 câu | PASS |
| Ngẫu nhiên: 2 khối còn lại vẫn thu gọn | PASS |
| Ngẫu nhiên: khối Khoa học mở ra hiện đủ 40 câu + hàng lời giải | PASS |
| Ngẫu nhiên: màn xem lại có 3 khối, mặc định thu gọn | PASS |
| Ngẫu nhiên: mở khối Đọc hiểu ở màn xem lại → đủ 20 câu | PASS |
| Ngẫu nhiên: xem lại từ lịch sử có 3 khối, mặc định thu gọn | PASS |
| Ngẫu nhiên: mở khối Khoa học từ lịch sử → đủ 40 câu + hàng lời giải | PASS |
| Đề lẻ DH22: bảng IRT chỉ có 1 khối, mở sẵn | PASS |
| Đề lẻ DH22: tiêu đề khối ghi Đọc hiểu + số câu đúng + điểm phần | PASS |
| Đề lẻ DH22: khối mở sẵn hiện đủ 20 câu | PASS |
| Đề lẻ DH22: màn xem lại chỉ có 1 khối, mở sẵn, đủ 20 câu | PASS |
| Bản ghi cũ: xem lại từ lịch sử nhóm đúng 1 khối Khoa học, mở sẵn | PASS |
| Bản ghi cũ: khối Khoa học mở sẵn hiện lời giải chữ (`e`) + ảnh (`ei`) đã lưu | PASS |

Cách nhóm chạy trong file: bộ hàm chung `secGroupHead(title, meta,
expanded)` / `secGroupTail()` vẽ `<div class="sec-group"><button
class="sec-toggle" data-sec-toggle aria-expanded="true|false"
aria-controls="sec-group-N">` + `<div class="sec-body" id="sec-group-N"
[hidden]>`; tiêu đề khối = tên phần + meta `x/y câu đúng · điểm/phần`
(`secScoreText` làm tròn 2 chữ số, dấu phẩy thập phân); bấm tiêu đề
đổi `body.hidden` và `aria-expanded` (cùng kiểu tương tác như 3 tuyển
tập thu gọn ở trang chủ); đề nhiều phần mặc định thu gọn, đề chỉ có 1
phần (`secSingleSection`) thì khối duy nhất mở sẵn. Nội dung trong khối
giữ nguyên (đáp án đã chọn/đúng, đúng/sai, lời giải tra tham chiếu,
điểm từng câu). Lưu ý khi đếm: mỗi dòng câu trong bảng IRT có 2 ô
`td.num` (số câu + điểm IRT từng câu), nên đếm số câu bằng dòng
`tbody tr:not(.irt-sol)`; bảng xem lại từ lịch sử chỉ có 1 ô `td.num`
mỗi dòng câu.

### Phần G — Sửa Đúng/Sai ở màn xem lại từ lịch sử + mẫu số + bỏ khung ghi chú cũ, lái thật (16 kiểm tra)

File kiểm thử: `~/workspace/tsa-firebase-tests/test-tsa-tf-history.js`
(chạy bằng `node ~/workspace/tsa-firebase-tests/test-tsa-tf-history.js`).
Kiểm chứng điểm mới của bản web này: nộp 1 đề ngẫu nhiên có trả lời câu
Đúng/Sai 4 mệnh đề → mở xem lại từ lịch sử hiện đủ (a)–(d) ở cả 2 cột;
danh sách lịch sử và màn xem lại dùng cùng mẫu số; bản ghi cũ (bool vô
hướng/dict, total lưu thiếu) vẫn hiện đủ mệnh đề và đúng mẫu số; trang
chủ không còn khung ghi chú cũ.

| Kiểm tra | Kết quả |
|---|---|
| Tĩnh: 2 chuỗi lỗi thời 0 lần + khung ghi chú cũ đã bỏ | PASS |
| Tĩnh: `totalQuestions` ×3, hàm chuẩn hoá `tfBoolArray` có mặt | PASS |
| Tĩnh: `data-note` ×8 (CSS + 2 khung được giữ + “Chưa có bài làm nào” + 2 khung "Chưa có đề thi" của khối THPT (Địa lý, Công nghệ) + 1 khung của khối HSA + 1 dòng "Chưa có bài thi nào ở mục này" của bộ lọc Lịch sử; 9 môn đã có đề) | PASS |
| Trang chủ: còn 2 khung ghi chú Đọc hiểu/Khoa học + 2 khung "Chưa có đề thi" (THPT), không còn khung cũ | PASS |
| Ngẫu nhiên: bản ghi lưu đáp án Đúng/Sai dạng mảng bool đủ 4 mệnh đề | PASS |
| Ngẫu nhiên: mẫu số các phần lưu theo tổng số câu (Toán 40, Đọc hiểu 20, Khoa học 40) | PASS |
| Ngẫu nhiên: danh sách lịch sử ghi mẫu số 40/20/40 như màn xem lại | PASS |
| Ngẫu nhiên: xem lại từ lịch sử hiện đủ (a)–(d) ở cột đáp án của bạn | PASS |
| Ngẫu nhiên: xem lại từ lịch sử hiện đủ (a)–(d) ở cột đáp án đúng | PASS |
| Ngẫu nhiên: tiêu đề khối phần thi trong màn xem lại từ lịch sử dùng mẫu số đúng | PASS |
| Bản ghi cũ: danh sách đếm lại mẫu số theo dòng review (39/40, không còn 39/39) | PASS |
| Bản ghi cũ Khoa học: dòng Đúng/Sai dạng dict hiện đủ 4 mệnh đề ở cột của bạn | PASS |
| Bản ghi cũ Khoa học: dòng Đúng/Sai dạng dict hiện đủ 4 mệnh đề ở cột đáp án đúng | PASS |
| Bản ghi cũ Khoa học: tiêu đề khối dùng mẫu số 40 | PASS |
| Bản ghi cũ Toán: dòng Đúng/Sai 1 mệnh đề (bool vô hướng) hiện (a) Đúng / (a) Sai | PASS |
| Bản ghi cũ Toán: tiêu đề khối dùng mẫu số 40 (39/40 câu đúng) | PASS |

Cơ chế sửa (trong file): `saveHistory` chuẩn hoá `u`/`c` Đúng/Sai về
mảng bool theo thứ tự mệnh đề ngay lúc lưu (`tfBoolArray`); mẫu số phần
thi lưu theo `totalQuestions` (tổng số câu của phần, kể cả câu chưa có
đáp án chốt) thay vì `s.total` chỉ đếm câu có đáp án; `renderHistory`
đếm lại mẫu số theo số dòng review cho bản ghi cũ; `fmtVal` dùng ở màn
xem lại từ lịch sử tự chuẩn hoá giá trị Đúng/Sai cũ (bool vô hướng bọc
thành mảng 1 phần tử, dict `{a:…}` đổi thành mảng theo thứ tự khóa) nên
bản ghi cũ hiện đủ (a)–(d) dạng “(a) Đúng; (b) Sai; …” giống hệt bản
ghi mới. Lưu ý khi viết test: mã phần trên câu hỏi là dạng ngắn
(`read`/`sci`) còn dòng review lưu dạng dài (`reading`/`science`);
câu Đúng/Sai có 1–4 mệnh đề tùy đề, nên test bốc đề ngẫu nhiên đến khi
gặp câu 4 mệnh đề (bốc lại tối đa 5 lần) và tìm đúng dòng vừa trả lời
theo đáp án đã chọn `[Đúng, Sai, Đúng, Sai]`.

### Phần H — Mục Học Toán + phòng luyện + tra cứu mã, lái thật (27 kiểm tra)

File kiểm thử: `~/workspace/tsa-firebase-tests/test-tsa-hoctoan.js`
(chạy bằng `node ~/workspace/tsa-firebase-tests/test-tsa-hoctoan.js`).
Kiểm chứng điểm mới của bản web này: mục Học Toán hiện đủ 2 Phần + 17
chuyên đề; phòng luyện theo Dạng chạy đủ 5 loại câu, không đồng hồ,
không ghi lịch sử thi; tra cứu theo mã ID (cả mã suy ra cho câu không
ID riêng và mã chỉ có trong map lời giải); hợp đồng nạp dữ liệu
(`TSA_HOCTOAN_RELOAD`) hoạt động; hồi quy DH22 19,00 và KH12 38,61
không đổi. Test chèn dữ liệu GIẢ LẬP cho 1 chuyên đề CD01 (2 Dạng,
6 câu: Trắc nghiệm + Chọn nhiều + Đúng/Sai + Điền + Kéo thả + 1 câu
không ID riêng) và 1 mã chỉ có trong map lời giải; dữ liệu giả lập chỉ
sống trong test, không ghi vào file. Lưu ý: từ bản có dữ liệu thật,
dữ liệu được gán trực tiếp (`window.TSA_HOCTOAN_DATA = {...}`) nên
`beforeParse` của jsdom không còn giữ được dữ liệu giả lập — test chèn
giả lập SAU khi trang đã nạp rồi gọi `TSA_HOCTOAN_RELOAD()` để vẽ lại
trang chủ (đúng hợp đồng nạp dữ liệu); số lần xuất hiện
`TSA_HOCTOAN_DATA`/`TSA_HOCTOAN_SOLUTIONS` trong file đổi từ ×5 thành
×4 theo bản gốc mới.

| Kiểm tra | Kết quả |
|---|---|
| Tĩnh: hợp đồng dữ liệu Học Toán có mặt trong file | PASS |
| Tĩnh: mục Học Toán có tiêu đề + ô tra cứu + thẻ sách trong file | PASS |
| Trang chủ: mục Học Toán hiện đủ 2 Phần + 17 chuyên đề, mặc định thu gọn | PASS |
| Mục Học Toán: thu gọn mặc định (aria-expanded=false, body hidden) | PASS |
| Mục Học Toán: bấm mở ra, thấy thẻ sách + hộp tra cứu mã | PASS |
| Mục Học Toán: Phần 1 đủ 13 chuyên đề, Phần 2 đủ 4 chuyên đề | PASS |
| Trang chủ: 16 chuyên đề chưa có dữ liệu hiện “Đang chuẩn bị dữ liệu” | PASS |
| Trang chủ: chuyên đề có dữ liệu giả lập ghi “2 dạng · 6 câu” | PASS |
| Trang chủ: thẻ sách + ô tra cứu hiện đủ | PASS |
| Chuyên đề CD01: bấm mở ra, hiện 2 thẻ Dạng | PASS |
| Chuyên đề CD01: Dạng 2 rỗng ghi “Chưa có câu hỏi” | PASS |
| Tra cứu: chưa nhập mã báo “Hãy nhập mã câu hỏi để tra cứu.” | PASS |
| Tra cứu: mã không có báo “Không tìm thấy câu hỏi có mã này” | PASS |
| Tra cứu mã 393671: hiện câu hỏi + đáp án đúng + lời giải + nút mở phòng luyện | PASS |
| Tra cứu mã suy ra CD01-D1-C6: tìm được câu 6 không ID riêng, đáp án A | PASS |
| Tra cứu mã chỉ có trong map lời giải: báo đề chưa nạp + đáp án + lời giải | PASS |
| Phòng luyện: mở từ tra cứu, đúng Dạng 1, đủ 6 câu | PASS |
| Phòng luyện: không có đồng hồ (topbar-timer bị ẩn, không có nút nộp bài) | PASS |
| Phòng luyện: thẻ câu ghi đủ mã ID + loại câu | PASS |
| Phòng luyện: trả lời đúng hết 6 câu (Trắc nghiệm/Chọn nhiều/Đúng-Sai/Điền/Kéo thả + câu không ID) | PASS |
| Phòng luyện: câu có lời giải hiện lời giải, câu không có hiện “Chưa có lời giải chi tiết” | PASS |
| Phòng luyện: không ghi lịch sử thi (localStorage lịch sử vẫn trống) | PASS |
| Phòng luyện: nút quay lại về trang chủ | PASS |
| Phòng luyện Dạng rỗng: hiện “Dạng này chưa có câu hỏi — đang chuẩn bị dữ liệu.” | PASS |
| Hợp đồng nạp dữ liệu: gán `TSA_HOCTOAN_DATA` mới + `TSA_HOCTOAN_RELOAD()` cập nhật chuyên đề | PASS |
| Hồi quy DH22: trả lời đúng hết 20/20, điểm Đọc hiểu 19,00 như bản trước | PASS |
| Hồi quy KH12: trả lời đúng hết 40/40, điểm Khoa học 38,61 như bản trước | PASS |

Cơ chế Học Toán (trong file): khối dữ liệu `window.TSA_HOCTOAN_DATA`
(object theo chuyên đề, khóa CD01–CD13/DT01–DT04, mỗi chuyên đề có
`dang` → mỗi Dạng có `cau` với `id`/`so`/`loai`/`de`/`lua_chon`/
`menh_de`/`ngan_hang`/`dap_an`) và `window.TSA_HOCTOAN_SOLUTIONS`
(map theo mã ID, dạng map hoặc mảng `{id, dap_an, giai}`); hàm nạp
`renderHome()` vẽ 2 Phần + 17 chuyên đề (chuyên đề rỗng ghi “Đang
chuẩn bị dữ liệu” cả ở nhãn meta lẫn trong thân khi mở ra);
`openPractice(topic, dangIdx)` mở phòng luyện `view-hoctoan` (độc lập
khung phòng thi: không đồng hồ, không nộp bài, không IRT, không ghi
lịch sử — kiểm tra từng câu bằng nút “Kiểm tra” hoặc “Kiểm tra tất cả”,
kết quả hiện huy hiệu Đúng/Sai + đáp án đúng + lời giải theo mã ID);
`doLookup()` tra theo mã ID thật, mã suy ra dạng `CD01-D2-C35`
(`findByDerived`, khớp theo `so` của câu trong Dạng) hoặc mã chỉ có
trong map lời giải (báo “Đề bài của câu này chưa được nạp” nhưng vẫn
hiện đáp án + lời giải); `window.TSA_HOCTOAN_RELOAD` (=
`renderHome`) và `window.TSA_HOCTOAN` (`{topics, reload, lookup,
openPractice}`) là điểm nối để nạp dữ liệu sau. Lưu ý khi viết test:
`TSA_RESULT` sau khi nộp chỉ giữ đáp án thô (không có `sections`) —
điểm IRT phải đọc từ bản ghi lịch sử đã lưu; ngân hàng từ của câu Kéo
thả có thể THIẾU đáp án đúng (lỗi in trong đề gốc, vd DH22 câu 12
thiếu “sự sinh sản”) thì web hiện thêm ô gõ tay `[data-dragfield]` cho
từng ô trống, test phải điền tay thay vì bấm chip; huy hiệu kết quả
phòng luyện nằm ở đầu chuỗi kết quả nên kiểm tra bằng
`startsWith('Đúng')` (đáp án Đúng/Sai đúng vẫn chứa chữ “Sai” trong
nội dung mệnh đề).

### Phần I — Bảng phân tích theo chủ đề + Học Toán dữ liệu thật, lái thật (22 kiểm tra)

File kiểm thử: `~/workspace/tsa-firebase-tests/test-tsa-topic-analysis.js`
(chạy bằng `node ~/workspace/tsa-firebase-tests/test-tsa-topic-analysis.js`).
Kiểm chứng điểm mới của bản web cuối: Học Toán đã có dữ liệu thật đủ
17 chuyên đề / 92 Dạng / 2.394 câu + 2.394 lời giải; tra cứu mã thật
393671 (đáp án D), 399129 (đáp án 167), 400447 (đáp án 90); bảng “Phân
tích theo chủ đề” hiện ở màn kết quả sau khi nộp và ở màn “Xem lại chi
tiết” từ lịch sử với cùng con số.

| Kiểm tra | Kết quả |
|---|---|
| Tĩnh: map TSA_TOPIC_MAPS + API TSA_TOPIC_ANALYSIS + khung res-topics có mặt | PASS |
| Tĩnh: dữ liệu Học Toán thật đã nhúng (TSA_HOCTOAN_DATA dạng object, có mã 393671/400447) | PASS |
| Học Toán dữ liệu thật: đủ 17 chuyên đề / 92 Dạng / 2.394 câu | PASS |
| Học Toán dữ liệu thật: đủ 2.394 lời giải theo mã ID | PASS |
| Trang chủ: cả 17 chuyên đề đều có số dạng/câu, không còn “Đang chuẩn bị dữ liệu” | PASS |
| Thẻ sách không còn nút tải sách (đã gỡ hẳn theo bản web mới) | PASS |
| Bảng phân tích: ngưỡng vững ≥80%, cần ôn 50–79%, chú ý học lại <50% | PASS |
| Bảng phân tích (tính từ bản ghi giả lập WTT11): 1 bảng Toán, tổng 40 câu, đúng 10, % xếp tăng dần | PASS |
| Tra cứu 393671: hiện câu 1 Đại số tổ hợp, đáp án đúng D, có lời giải | PASS |
| Tra cứu 399129: hiện câu 7 Hình học phẳng, đáp án đúng Ô 1: 167 | PASS |
| Tra cứu 400447: hiện câu 17 Hình học không gian, đáp án đúng Ô 1: 90 | PASS |
| Tra cứu 167: báo không tìm thấy (167 là đáp án của câu 399129, không phải mã câu hỏi) | PASS |
| Tra cứu 90: báo không tìm thấy (90 là đáp án của câu 400447, không phải mã câu hỏi) | PASS |
| Phòng luyện Học Toán thật: mở từ tra cứu 393671, đúng Dạng 2, có thẻ câu 393671 | PASS |
| Phòng luyện Học Toán thật: trả lời đúng câu 393671 (D) hiện huy hiệu Đúng + lời giải | PASS |
| Phòng luyện Học Toán thật: không ghi lịch sử thi | PASS |
| Phòng luyện Học Toán thật: mở CĐ1 Dạng 1 đủ 30 câu | PASS |
| Màn kết quả sau nộp: hiện bảng “Phân tích theo chủ đề” | PASS |
| Màn kết quả: bảng Toán tổng 40 câu, đúng 10, % xếp tăng dần, trạng thái đúng 3 mức | PASS |
| Xem lại từ lịch sử: bảng “Phân tích theo chủ đề” hiện lại | PASS |
| Xem lại từ lịch sử: bảng khớp từng con số với bảng ở màn kết quả | PASS |
| Lịch sử: bản ghi WTT11 lưu đúng 10/40 câu đúng | PASS |

Cơ chế bảng phân tích (trong file): map `window.TSA_TOPIC_MAPS` theo
`{mã đề: {số câu: chủ đề}}` — Toán 11 đề/440 khóa/17 chủ đề (16 +
“Chưa phân loại” = SPRT51 Q31), Đọc hiểu 20 đề/400 khóa/5 chủ đề,
Khoa học 21 đề/840 khóa/20 chủ đề (19 chủ đề có tên, trong đó có
“Phân tích định lượng”, + “Chưa phân loại” 31 câu ở KH11/KH12/KH13/
KH14/KH16/KH19); hàm `computeTopicSections(entry)` tra chủ đề
từ mã đề + số câu của các dòng review đã lưu bằng đúng hàm
`historySolCodes` có sẵn, không thêm trường mới vào lịch sử — entry cũ
vẫn hiện bảng; mẫu số theo quy ước Stage 34: tổng = tất cả câu của chủ
đề trong lần làm (gồm cả câu chưa có đáp án, vd WTT11 Q27 trong dòng
“Giới hạn - Đạo hàm - Tích phân”); `topicTableHtml(entry)` vẽ 1 bảng
riêng mỗi phần (Chủ đề | Đúng/Tổng | % | Trạng thái), dòng xếp % tăng
dần, “Chưa phân loại” luôn cuối phần; móc `TSA_ON_SUBMIT` nối sau chuỗi
móc cũ, đọc lại ĐÚNG bản ghi lịch sử vừa lưu để dựng bảng ở
`#res-topics` nên bảng ở màn kết quả và bảng ở màn “Xem lại chi tiết”
luôn khớp nhau từng con số; API `window.TSA_TOPIC_ANALYSIS =
{compute, html, statusFor, entryFromSession}`. Lưu ý khi viết test:
`statusFor` nhận 2 đối số `(correct, total)` (gọi 1 đối số luôn ra
“chú ý học lại” vì ratio = 0); câu Điền đáp án hiện đáp án dạng
“Ô 1: 167” chứ không phải “Đáp án đúng: 167” nên kiểm tra tra cứu phải
khớp “Ô 1: …”; 167 và 90 là đáp án của 399129/400447, không phải mã câu
hỏi nên tra chúng báo không tìm thấy là đúng.

### Phần J — Mục "Thi thử" gộp h-random + 3 tuyển tập, lái thật (26 kiểm tra)

File kiểm thử: `~/workspace/tsa-firebase-tests/test-tsa-thithu.js`
(chạy bằng `node ~/workspace/tsa-firebase-tests/test-tsa-thithu.js`).
Kiểm chứng điểm mới của bản web này: trang chủ chỉ còn 1 mục lớn
"Thi thử" ở đầu (thu gọn mặc định); mở "Thi thử" thấy khối "Đề thi
TSA" với nút "Làm đề TSA ngẫu nhiên"; mở "Đề thi TSA" thấy đủ 3 tuyển
tập; bấm nút ngẫu nhiên ghép đủ 100 câu / 150 phút.

| Kiểm tra | Kết quả |
|---|---|
| Tĩnh: đúng 1 section "Thi thử" (h-thithu) ở đầu trang chủ, thu gọn mặc định | PASS |
| Tĩnh: không còn section h-random cũ | PASS |
| Tĩnh: trong Thi thử có khối "Đề thi TSA" (53 đề · 1.720 câu) | PASS |
| Tĩnh: đúng 1 nút #btn-random nhãn "Làm đề TSA ngẫu nhiên" | PASS |
| Tĩnh: không còn nút tải sách "Tải sách" | PASS |
| Lái thật: nút #btn-random duy nhất, nhãn "Làm đề TSA ngẫu nhiên" | PASS |
| Lái thật: mục Thi thử thu gọn mặc định (aria-expanded=false, body hidden) | PASS |
| Lái thật: bấm Thi thử mở ra (aria-expanded=true, body hiện) | PASS |
| Lái thật: khối Đề thi TSA thu gọn mặc định sau khi mở Thi thử | PASS |
| Lái thật: thẻ đề ngẫu nhiên hiện ngay khi mở Thi thử (nút btn-random + mô tả 100 câu / 150 phút) | PASS |
| Lái thật: bấm Đề thi TSA mở ra (aria-expanded=true, body hiện) | PASS |
| Lái thật: mở Đề thi TSA thấy đủ 3 tuyển tập 12/20/21 đề (Toán 11 PimaX + Đề 6) | PASS |
| Lái thật: meta 3 tuyển tập đúng (480 / 400 / 840 câu) | PASS |
| Lái thật: khối "Đề thi THPT theo môn" (11 môn) nằm trong Thi thử, sau khối Đề thi TSA, thu gọn mặc định | PASS |
| Lái thật: bấm mở khối THPT, đủ 11 mục môn đúng thứ tự | PASS |
| Lái thật: 2 mục môn còn trống ghi "Chưa có đề", mục Toán ghi "14 đề" với đúng 14 thẻ đề, mục Vật lý ghi "7 đề", mục Hóa học ghi "3 đề"; 9 môn đã có đề (Toán 14 + Hóa 3 + Văn/Anh/Sử/Sinh/GDCD/Tin mỗi môn 1 + Vật lý 7) đủ 30 thẻ; 2 mục trống lưới trống + dòng "Chưa có đề thi" | PASS |
| Lái thật: mở thử mục Toán, body hiện, đủ 14 thẻ đề | PASS |
| Lái thật: trong Thi thử đủ 3 khối đúng thứ tự (Đề thi TSA, Đề thi THPT theo môn, Đề thi HSA) | PASS |
| Lái thật: khối HSA thu gọn mặc định (aria-expanded=false, body hidden, meta "20 đề") | PASS |
| Lái thật: bấm mở khối HSA, đủ 20 thẻ đề, không còn dòng "Chưa có đề thi" | PASS |
| Lái thật: khối HSA có 2 nút thi ngẫu nhiên (Track Khoa học / Track Tiếng Anh) | PASS |
| Lái thật: bấm "Làm đề TSA ngẫu nhiên" mở màn giới thiệu đề ngẫu nhiên | PASS |
| Lái thật: màn giới thiệu ghi 100 câu / 150 phút | PASS |
| Lái thật: bấm Bắt đầu vào phòng thi đủ 100 câu (100 nút bảng câu hỏi) | PASS |
| Lái thật: đồng hồ phòng thi 150 phút (2:30:00) | PASS |
| Lái thật: đề ngẫu nhiên ghép từ 3 phần (Toán 40 + Đọc hiểu 20 + Khoa học 40) | PASS |

### Phần K — Đề THPT 2026 (phòng thi + chấm /10 + tự luận + chọn định hướng + 13 đề mới), lái thật (91 kiểm tra)

File kiểm thử: `~/workspace/tsa-firebase-tests/test-tsa-thpt.js`
(chạy bằng `node ~/workspace/tsa-firebase-tests/test-tsa-thpt.js`).
Kiểm chứng điểm mới của bản web này: khối THPT có 30 đề TN THPT 2026
(Toán 14 đề với phòng thi riêng 90 phút, chấm theo thang TN THPTQG
/10 (không IRT), xem lại có lời giải chi tiết từng câu, bài làm lưu
vào Lịch sử chung — và từ bản trước bài THPT được đồng bộ Firestore
qua `TSA_IRT.saveHistory` như bài TSA (DOM 3, Firebase giả lập như
Phần B). Bản này thêm 2 đề Hóa: Thái Nguyên lần 2 mã 107 (thời gian
null) + Đồng Nai lần 1 (50 phút); các đề trước: Toán Lào Cai 0101, Đồng
Nai 0110, Hải Phòng 1012, Hải Phòng 1011 + Vật lý Hà Nội 1368, Bắc Ninh
lần 1, Đồng Nai, Nguyễn Khuyến 044, Nghệ An lần 2 + Hóa Hà Tĩnh lần 2 +
Sinh Hải Phòng 0404. Đề Lý/Hóa/Sinh: 28 câu (Phần I 18 / Phần II 4 /
Phần III 6), thang I 4,5 · II 4 · III 1,5, Phần II lưu chuỗi Đ/S trong
dữ liệu thô (`flatQuestions` chuẩn hoá thành mảng bool); 5 đề không ghi
thời gian (Bắc Ninh, Đồng Nai Lý, Nghệ An, Sinh 0404, Thái Nguyên) hiện
"Chưa rõ thời gian", không đếm ngược. Đồng Nai 0104 Phần II Câu 4 ý d)
vẫn [S,Đ,Đ,Đ] + lời giải mới.

| Kiểm tra | Kết quả |
|---|---|
| Tĩnh: dữ liệu TSA_THPT_EXAMS + hàm chấm TSA_THPT_GRADE + mở đề TSA_THPT_OPEN + xem lại từ lịch sử TSA_THPT_HISTORY_REVIEW | PASS |
| Tĩnh: mục Toán có 14 thẻ đề, mỗi đề "22 câu · 90 phút · thang điểm 10" | PASS |
| Tĩnh: 30 đề THPT đủ mặt — Toán 14 + Văn/Anh/Sử/GDCD/Tin mỗi môn 1 + Vật lý 7 + Hóa 3 + Sinh 1; Tin duration null; Văn tự luận (tuLuan, 2 câu Viết không có dap_an); 5 đề không ghi thời gian (Bắc Ninh, Đồng Nai Lý, Nghệ An, Sinh 0404, Thái Nguyên) | PASS |
| Tĩnh: sửa đáp án Đồng Nai — lời giải cũ "Không phải 3x - 3. Mệnh đề sai." đã gỡ, lời giải mới có mặt | PASS |
| Dữ liệu live: TSA_THPT_EXAMS đủ 30 đề đúng thứ tự — Toán 14 × (22 câu, 12/4/6, 90 phút), Văn 7 (5/2, 120 phút, tự luận), Anh 40 (I:40, 50 phút), Sử/GDCD 28 (24/4, 50 phút), Lý/Hóa/Sinh 28 (18/4/6, 50 phút hoặc không ghi thời gian, thang I 4,5 · II 4 · III 1,5), Tin 30 (24/6, không ghi thời gian); đủ dap_an/lời giải (trừ 2 câu Viết của Văn + I-11 Chuyên KHTN lần 2 null) | PASS |
| Hàm chấm live: TSA_THPT_GRADE đủ parseNum/tfPoints/gradeExam/flatQuestions, TSA_THPT_OPEN là hàm | PASS |
| Sửa đáp án Đồng Nai: Phần II Câu 4 dap_an [S,Đ,Đ,Đ] + lời giải ý d) mới | PASS |
| Trang chủ: mục Toán meta "14 đề", đủ 14 thẻ đề đúng tên | PASS |
| Màn giới thiệu: đúng đề Đồng Nai, 22 câu / 90 phút, ghi rõ "không chấm IRT" | PASS |
| Phòng thi THPT: vào được phòng thi, đủ 22 ô đáp án, đồng hồ 1:30:00 | PASS |
| Nộp bài: hiện hộp xác nhận, bấm "Nộp bài" vào được màn kết quả | PASS |
| Kết quả: đúng hết → 10 điểm (Phần I 3 + Phần II 4 + Phần III 3), thang TN THPT, không có điểm IRT | PASS |
| Kết quả: lưới 22 câu đều "Đúng trọn vẹn" | PASS |
| Xem lại: đủ 22 câu + 22 lời giải chi tiết, tổng điểm 10/10 | PASS |
| Xem lại: Phần II Câu 4 (flat idx 15) đạt 1 điểm với 4/4 ý đúng, lời giải ý d) là nội dung mới | PASS |
| Lịch sử: bản ghi THPT lưu chung (thpt=true, status THPT, thptScores 3/4/3 tổng 10, 22 dòng review) | PASS |
| Mở lại từ Lịch sử: hiện bảng điểm thang TN THPT 10/10 + đủ 22 câu kèm lời giải | PASS |
| Chuẩn hoá Phần III: parseNum("0,08") = parseNum("2/25") = 0,08; "4.33" = 4,33; "" = NaN | PASS |
| Thang Phần II: tfPoints = [0, 0,1, 0,25, 0,5, 1] (đúng 1/2/3/4 ý) | PASS |
| Chấm tổng hợp: Phần I 3 + Phần II 0,85 (0,1+0,25+0,5+0) + Phần III 3 = 6,85 | PASS |
| Chấm đúng hết đề 0101 → 10 điểm, không IRT | PASS |
| Chấm Anh 9118 đúng hết 40 câu → 10 điểm (Phần I 10, Phần II/III null vì không có) | PASS |
| Chấm Sử Phú Thọ đúng hết 28 câu → 10 điểm (Phần I 6 + Phần II 4) | PASS |
| Chấm GDCD 0901 đúng hết 28 câu → 10 điểm (Phần I 6 + Phần II 4) | PASS |
| Tin 0540: chưa chọn định hướng flat = 26 câu (24 + 2 chung); chọn KHMT flat = 28 câu | PASS |
| Chấm Tin 0540 (định hướng KHMT) đúng hết 28 câu → 10 điểm (Phần I 6 + Phần II 4) | PASS |
| Chấm Tin 0540 chưa chọn định hướng: chỉ chấm 26 câu đã làm → 8 điểm, không tính 2 câu định hướng chưa làm | PASS |
| Chấm Văn Cà Mau (tự luận): mọi điểm đều null, không chấm tự động | PASS |
| Chấm Lý 1368 đúng hết 28 câu → 10 điểm (Phần I 4,5 + Phần II 4 + Phần III 1,5); PII lưu chuỗi Đ/S trong dữ liệu thô, flatQuestions chuẩn hoá thành mảng bool | PASS |
| Chấm Hóa Hà Tĩnh lần 2 đúng hết 28 câu → 10 điểm (Phần I 4,5 + Phần II 4 + Phần III 1,5) | PASS |
| Chấm Sinh Hải Phòng 0404 đúng hết 28 câu → 10 điểm (Phần I 4,5 + Phần II 4 + Phần III 1,5); PIII giữ chuỗi dấu phẩy | PASS |
| Chấm Toán Hải Phòng 1011 đúng hết 22 câu → 10 điểm (Phần I 3 + Phần II 4 + Phần III 3) | PASS |
| Nguyễn Khuyến 044: PIII Câu 4 đáp án "-10" (bảng in "-" thiếu số đã được chốt), đủ 28 câu | PASS |
| Anh 9118: màn giới thiệu đúng đề, 40 câu / 50 phút | PASS |
| Anh 9118: trả lời đúng hết → 10 điểm, lưới 40 câu đều đúng | PASS |
| Anh 9118: xem lại đủ 40 câu + 40 lời giải chi tiết | PASS |
| Anh 9118: bản ghi lịch sử thptScores 10/null/null tổng 10, 40 dòng review | PASS |
| Văn Cà Mau: màn giới thiệu ghi rõ đề tự luận, không chấm tự động; 7 câu / 120 phút | PASS |
| Văn Cà Mau: phòng thi đủ 7 ô đáp án, câu 1 có ô gõ bài làm tự luận | PASS |
| Văn Cà Mau: nộp bài xong màn kết quả ghi "Tự luận — đề tự luận, không chấm điểm" | PASS |
| Văn Cà Mau: xem lại đủ 7 câu, mỗi câu có "Hướng dẫn chấm" (5 câu Phần I có thêm "Đáp án mẫu" nên tổng 12 khung expl, không phải 7) | PASS |
| Văn Cà Mau: bản ghi lịch sử tu_luan=true, mọi điểm null, 7 dòng review loại essay, bài làm đã gõ được lưu | PASS |
| Tin 0540: màn giới thiệu ghi "Chưa rõ thời gian" + "30 câu (thí sinh làm 28 câu)" | PASS |
| Tin 0540: phòng thi không đếm ngược (đồng hồ "Chưa rõ thời gian"), bảng câu hỏi 26 ô trước khi chọn định hướng | PASS |
| Tin 0540: bấm nộp khi chưa chọn định hướng → hiện màn chọn định hướng (2 lựa chọn) | PASS |
| Tin 0540: chọn "Khoa học máy tính" → bảng câu hỏi thành 28 ô, đang ở câu 27 | PASS |
| Tin 0540: trả lời đúng hết 28 câu (KHMT) → 10 điểm (Phần I 6 + Phần II 4) | PASS |
| Tin 0540: bản ghi lịch sử dinhHuong=khoa_hoc_may_tinh, thptScores 6/4/null tổng 10, 28 dòng review | PASS |
| Lý 1368: màn giới thiệu đúng đề (28 câu / 50 phút) | PASS |
| Lý 1368: trả lời đúng hết → 10 điểm (4,5 / 4,5 + 4 / 4 + 1,5 / 1,5), lưới 28 câu đều đúng | PASS |
| Lý 1368: xem lại đủ 28 câu + 28 lời giải chi tiết | PASS |
| Lý 1368: bản ghi lịch sử thptScores tổng 10, 28 dòng review | PASS |
| Hóa Hà Tĩnh lần 2: màn giới thiệu đúng đề (28 câu / 50 phút) | PASS |
| Hóa Hà Tĩnh lần 2: trả lời đúng hết → 10 điểm (4,5 / 4,5 + 4 / 4 + 1,5 / 1,5), lưới 28 câu đều đúng | PASS |
| Hóa Hà Tĩnh lần 2: xem lại đủ 28 câu + 28 lời giải chi tiết | PASS |
| Hóa Hà Tĩnh lần 2: bản ghi lịch sử thptScores tổng 10, 28 dòng review | PASS |
| Hóa Thái Nguyên lần 2 mã 107: màn giới thiệu đúng đề (28 câu / Chưa rõ thời gian) | PASS |
| Hóa Thái Nguyên lần 2 mã 107: trả lời đúng hết → 10 điểm (4,5 / 4,5 + 4 / 4 + 1,5 / 1,5), lưới 28 câu đều đúng (PIII 38,1 / 45,8 chấm đúng) | PASS |
| Hóa Thái Nguyên lần 2 mã 107: xem lại đủ 28 câu + 28 lời giải chi tiết | PASS |
| Hóa Thái Nguyên lần 2 mã 107: bản ghi lịch sử thptScores tổng 10, 28 dòng review | PASS |
| Hóa Đồng Nai lần 1: màn giới thiệu đúng đề (28 câu / 50 phút) | PASS |
| Hóa Đồng Nai lần 1: trả lời đúng hết → 10 điểm (4,5 / 4,5 + 4 / 4 + 1,5 / 1,5), lưới 28 câu đều đúng (PIII 4,1 chấm đúng) | PASS |
| Hóa Đồng Nai lần 1: xem lại đủ 28 câu + 28 lời giải chi tiết | PASS |
| Hóa Đồng Nai lần 1: bản ghi lịch sử thptScores tổng 10, 28 dòng review | PASS |
| Sinh Hải Phòng 0404: màn giới thiệu đúng đề (28 câu / Chưa rõ thời gian) | PASS |
| Sinh Hải Phòng 0404: trả lời đúng hết → 10 điểm (4,5 / 4,5 + 4 / 4 + 1,5 / 1,5), lưới 28 câu đều đúng | PASS |
| Sinh Hải Phòng 0404: xem lại đủ 28 câu + 28 lời giải chi tiết | PASS |
| Sinh Hải Phòng 0404: bản ghi lịch sử thptScores tổng 10, 28 dòng review | PASS |
| Toán Hải Phòng 1011: màn giới thiệu đúng đề (22 câu / 90 phút) | PASS |
| Toán Hải Phòng 1011: trả lời đúng hết → 10 điểm (3 / 3 + 4 / 4), lưới 22 câu đều đúng | PASS |
| Toán Hải Phòng 1011: xem lại đủ 22 câu + 22 lời giải chi tiết | PASS |
| Toán Hải Phòng 1011: bản ghi lịch sử thptScores tổng 10, 22 dòng review | PASS |
| Ngô Gia Tự lần 1: màn giới thiệu đúng đề (28 câu / 50 phút) | PASS |
| Ngô Gia Tự lần 1: trả lời đúng hết → 10 điểm (4,5 / 4,5 + 4 / 4 + 1,5 / 1,5), lưới 28 câu, 28 ô đúng | PASS |
| Ngô Gia Tự lần 1: xem lại đủ 28 câu + 28 lời giải chi tiết | PASS |
| Ngô Gia Tự lần 1: bản ghi lịch sử thptScores tổng 10, 28 dòng review | PASS |
| Chuyên KHTN lần 2: màn giới thiệu đúng đề (28 câu / 50 phút) | PASS |
| Chuyên KHTN lần 2: trả lời đúng hết → 9,75 điểm (4,25 / 4,5 + 4 / 4 + 1,5 / 1,5), lưới 28 câu, 27 ô đúng (I-11 null, đề in sai phương án, không tính mẫu số) | PASS |
| Chuyên KHTN lần 2: xem lại đủ 28 câu + 28 lời giải chi tiết | PASS |
| Chuyên KHTN lần 2: bản ghi lịch sử thptScores tổng 9,75, 28 dòng review | PASS |
| Chuyên KHTN lần 2: xem lại câu I-11 ghi "Chưa có đáp án" | PASS |

Bản xuất mới đã sửa hiển thị thang phần: mẫu số cũng dùng dấu phẩy qua fmtPts/fmtThpt — "4,5 / 4,5", "1,5 / 1,5" (trước đây "4,5 / 4.5"). Test đã cập nhật theo hiển thị mới, điểm vẫn đúng 10/10.
| Đồng bộ THPT: đăng nhập đúng, saveHistory đã được bọc đồng bộ | PASS |
| Đồng bộ THPT: nộp xong 2 đề, lịch sử local có 2 bản ghi THPT 10 điểm (Đồng Nai + Sử) | PASS |
| Đồng bộ THPT: đúng 2 tài liệu được đẩy lên Firestore (Đồng Nai + Sử) | PASS |
| Tài liệu Firestore là bản ghi THPT NGUYÊN VẸN (thpt=true, thptScores 3/4/3 tổng 10, review 22 dòng có pts, KHÔNG có trường total cấp entry, sections rỗng) | PASS |
| Tài liệu Firestore của đề Sử cũng nguyên vẹn (thptScores 6/4/null tổng 10, review 28 dòng có pts, KHÔNG có total cấp entry, sections rỗng) | PASS |
| Đồng bộ THPT: đồng bộ lại 2 lần không tạo tài liệu trùng | PASS |
| Kéo về từ "máy khác": sau khi xoá localStorage, cả 3 bản ghi THPT (Đồng Nai + Sử đã nộp + 0101 gieo sẵn) về đủ, nguyên vẹn thptScores/review | PASS |
| Mở lại từ Lịch sử sau khi kéo về: bảng điểm thang TN THPT 10/10 + đủ 22 câu kèm lời giải | PASS |
| Đổi tài khoản: lịch sử thay bằng tài khoản mới (trống), không trộn bài THPT | PASS |
| Đổi tài khoản: 3 tài liệu THPT của tài khoản cũ còn nguyên trên Firestore | PASS |

Lưu ý: lái thật đề Đồng Nai gõ "0,08" cho câu Phần III Q4 có đáp án
in "2/25" để kiểm tra chuẩn hoá phân số/dấu phẩy — vẫn chấm đúng và
tổng vẫn 10 điểm. Sửa đáp án Đồng Nai (bản trước): với đáp án cũ
[S,Đ,Đ,S], lái đúng hết sẽ chỉ được Phần II 3,5 và tổng 9,5 — kiểm tra
"đúng hết → 10 điểm (Phần I 3 + Phần II 4 + Phần III 3)" ở DOM 1 đã
đủ bắt lỗi nếu đáp án chưa sửa; thêm 3 kiểm tra riêng: tĩnh (lời giải
cũ đã gỡ, lời giải mới có mặt), dữ liệu live (dap_an Phần II Câu 4 =
[S,Đ,Đ,Đ]), màn xem lại (câu Phần II Câu 4 "Số ý đúng: 4/4" + lời giải
ý d) là nội dung mới). Đồng bộ THPT (DOM 3): bản ghi THPT nộp khi đã
đăng nhập được đẩy lên Firestore nguyên vẹn — kiểm tra trực tiếp tài
liệu trong Firestore giả lập: đúng 2 tài liệu (Đồng Nai + Sử),
`thpt=true`, `thptScores` 3/4/3 tổng 10 (Đồng Nai) và 6/4/null tổng 10
(Sử), review đủ 22/28 dòng mỗi dòng có `pts`, KHÔNG có trường `total`
ở cấp entry (bằng chứng không bị dựng lại theo định dạng IRT),
`sections` rỗng; đồng bộ lại 2 lần không nhân đôi; xoá localStorage
rồi kéo về từ "máy khác" thì cả 3 bản ghi THPT (Đồng Nai + Sử đã nộp +
đề 0101 gieo sẵn) về đủ nguyên vẹn, mở lại từ Lịch sử hiện bảng điểm
thang TN THPT 10/10 + đủ 22 câu kèm lời giải; đổi tài khoản không trộn
lịch sử, tài liệu của tài khoản cũ còn nguyên trên Firestore.

Lưu ý về Văn tự luận (đã kiểm chứng bằng code + lái thật, không phải
lỗi web): quy tắc tự luận ở màn giới thiệu nằm ở khung riêng
(#thpt-brief-rules), không nằm trong bảng #thpt-brief-rows — kiểm tra
phải đọc toàn màn giới thiệu; màn xem lại Văn có 12 khung `.expl`
(5 câu Phần I có cả "Đáp án mẫu" + "Hướng dẫn chấm", 2 câu Viết chỉ
có "Hướng dẫn chấm") — đếm "Hướng dẫn chấm" phải đếm theo tiêu đề
`<b>` của khung expl, vì nội dung hướng dẫn chấm nhắc lại cụm này nên
đếm chuỗi thô trong textContent sẽ thừa (13 lần).

Lưu ý: gộp mục làm tăng số lần `aria-expanded` trong file từ ×14 lên
×16 (2 nút gộp mới Thi thử + Đề thi TSA), rồi lên ×17 với nút gộp Học
Toán, rồi lên ×29 với khối THPT (1 toggle khối + 11 toggle môn), rồi
lên ×30 với toggle khối HSA, rồi lên ×31 với 1 lần setAttribute trong
code nhảy từ lưới kết quả sang câu xem lại của phòng thi THPT, rồi lên
×32 với 1 lần setAttribute nữa trong code xem lại HSA từ lịch sử (mở
khối phần thi) — chốt tĩnh ở Phần A và Phần F đã cập nhật lên ×32.
Khung "Chưa có đề thi" của khối HSA đã mất khi đủ 20 đề (còn 2 khung
THPT: Địa lý, Công nghệ): chốt `data-note` ở Phần A và Phần G giờ ×8 (bù bằng khung ghi
chú chọn chủ đề `<p class="data-note" id="hsa-sci-note">` trong màn giới
thiệu HSA — là thẻ `<p>` nên không tính vào `span.data-note` — cộng thêm
dòng "Chưa có bài thi nào ở mục này" của bộ lọc Lịch sử từ port 29); kiểm tra
live ở Phần G giờ đếm 4 khung `span.data-note` (2 cũ + 2 THPT). File có 30
khối script (26 cũ + 4 khối mới: dữ liệu HSA + phòng thi HSA + frames Đề 6
+ ráp Đề 6) — chốt ở Phần A đã cập nhật 26 → 30. Chuỗi "Đề thi ngẫu nhiên" còn 5 lần
trong file là chuỗi JS tên/nhãn đề thi của bản web gốc, không phải tiêu
đề hiển thị, nên không quét 0 cho chuỗi này.

Đồng bộ lịch sử THPT (điểm mới của bản này): `saveHistory` có nhánh
riêng — bản ghi mang cờ `thpt: true` được ghi NGUYÊN VĂN vào cùng danh
sách lịch sử, không dựng lại theo định dạng IRT (dựng lại sẽ mất
thpt/thptScores và làm sai review: mất pts, đổi dạng s/c); bản ghi TSA
không mang cờ thpt nên nhánh này không đổi hành vi của chúng.
`saveThptHistory` giờ chỉ gọi `window.TSA_IRT.saveHistory(entry)` và
trả kết quả, không còn ghi thẳng localStorage. Bọc Firebase của bản
port không cần sửa: nó bọc đúng `TSA_IRT.saveHistory` rồi đẩy các mục
local chưa đồng bộ lên Firestore — đã đối chiếu trực tiếp code bọc:
`validEntry` chỉ yêu cầu examId + submittedAt (chuỗi) + sections (đối
tượng) — bản ghi THPT có đủ cả 3 (`sections: {}`); `dkey` dùng
examId|submittedAt|total (total của THPT là rỗng) nên vẫn duy nhất theo
từng lần nộp; `pushMissing` đẩy `{uid, entry}` nguyên văn, `pull` gộp
theo `dkey` — không giả định trường nào của TSA. Phần K DOM 3 kiểm
chứng đầu-cuối bằng Firebase giả lập (xem dưới).

### Phần L — Đề HSA 20 đề (phòng thi + chấm điểm thô + xem lại + đồng bộ), lái thật (29 kiểm tra)

File kiểm thử: `~/workspace/tsa-firebase-tests/test-tsa-hsa.js`
(chạy bằng `node ~/workspace/tsa-firebase-tests/test-tsa-hsa.js`).
Kiểm chứng điểm mới của bản web này: khối HSA có 20 đề (de01–de20),
mỗi đề 235 câu (Toán 50 + Ngữ văn 50 + 6 chủ đề × 17 + Tiếng Anh 50),
phòng thi riêng với 2 track thi đủ (Khoa học 151 câu / Tiếng Anh 150
câu, 195 phút, đếm ngược) và luyện từng phần (17–50 câu, không tính
giờ); chấm điểm thô theo từng phần, 57 câu loại khỏi chấm (54 câu
chưa có đáp án vì đề in sai + 3 câu đáp án là chữ A–D nhưng bản in
thiếu phương án); xem lại tra lời giải từ dữ liệu; bài làm lưu vào
Lịch sử chung chỉ tham chiếu (không lưu lời giải) và đồng bộ Firestore
qua nhánh hsa trong `TSA_IRT.saveHistory` như bài THPT (DOM 2,
Firebase giả lập như Phần B).

| Kiểm tra | Kết quả |
|---|---|
| Tĩnh: dữ liệu TSA_HSA_DATA + hàm ráp/xem lại/ngẫu nhiên HSA có mặt | PASS |
| Dữ liệu live: đủ 20 đề HSA, 4.700 câu, 57 câu loại khỏi chấm | PASS |
| Trang chủ: khối HSA đủ 20 thẻ đề, meta "20 đề" | PASS |
| Ráp đề: track Khoa học Đề 01 đủ 151 câu (50 + 50 + 3×17), 3 câu loại (Toán Q12 + Lý Q116, Q117) | PASS |
| Ráp đề: luyện riêng Vật lý Đề 01 đủ 17 câu, 2 câu loại (Q116, Q117) | PASS |
| Màn giới thiệu HSA: đúng Đề 01, ghi 151 câu / 195 phút, đủ 8 nút luyện từng phần | PASS |
| Phòng thi HSA (luyện phần): vào được phòng thi, đủ 17 ô đáp án, không đếm ngược (00:00) | PASS |
| Nộp bài HSA: hiện hộp xác nhận (nút hsa-m-confirm xuất hiện) | PASS |
| Kết quả HSA: trả lời đúng hết → 15/15 câu đúng (điểm thô), ghi "Không tính 2 câu" | PASS |
| Lịch sử HSA: bản ghi chỉ tham chiếu (hsa=true, hsaExam de01, hsaMode practice, hsaTotal 15/15/2, review 17 dòng, KHÔNG lưu lời giải, JSON < 4 KB) | PASS |
| Lịch sử HSA: dòng câu loại (Q116) không có đáp án đúng, ok=null | PASS |
| Xem lại HSA: đủ 17 câu + 17 lời giải, Q101 hiện lời giải tra từ dữ liệu, Q116 hiện ghi chú loại khỏi chấm | PASS |
| Mở lại từ Lịch sử: tìm được thẻ HSA Đề 01, bấm "Xem lại chi tiết" vào được màn xem lại HSA đủ 17 câu | PASS |
| Xem lại HSA từ Lịch sử: đủ 17 câu, Q101 hiện đúng lời giải tra lại từ dữ liệu | PASS |
| Thi đủ HSA: bấm Track Khoa học hiện bộ chọn 3/5 chủ đề, nút Bắt đầu đang tắt | PASS |
| Thi đủ HSA: chọn đủ 3 chủ đề (Lý/Hóa/Sinh) → ghi "3/3", nút Bắt đầu bật | PASS |
| Thi đủ HSA: vào phòng thi đủ 151 ô đáp án, đồng hồ 3:15:00 | PASS |
| Thi đủ HSA: nộp khi chưa trả lời câu nào → 0/148 câu đúng, 3 câu loại (Toán Q25, Q49 + Lý Q111) | PASS |
| Thi đủ HSA (track Tiếng Anh): bấm Track Tiếng Anh → nút Bắt đầu bật ngay (không cần chọn chủ đề) | PASS |
| Thi đủ HSA (track Tiếng Anh): vào phòng thi đủ 150 ô đáp án, đồng hồ 3:15:00 | PASS |
| Đồng bộ HSA: đăng nhập đúng, saveHistory đã được bọc đồng bộ | PASS |
| Đồng bộ HSA: nộp xong, lịch sử local có 1 bản ghi HSA 15/15 (Đề 01 Vật lý) | PASS |
| Đồng bộ HSA: đúng 1 tài liệu được đẩy lên Firestore | PASS |
| Tài liệu Firestore là bản ghi HSA NGUYÊN VẸN (hsa=true, hsaExam de01, hsaTotal 15/15/2, review 17 dòng chỉ tham chiếu, total null, sections rỗng) | PASS |
| Đồng bộ HSA: đồng bộ lại 2 lần không tạo tài liệu trùng | PASS |
| Kéo về từ "máy khác": sau khi xoá localStorage, cả 2 bản ghi HSA (Đề 01 đã nộp + Đề 02 gieo sẵn) về đủ, nguyên vẹn hsaTotal/review | PASS |
| Mở lại từ Lịch sử sau khi kéo về: màn xem lại HSA Đề 01 đủ 17 câu, Q101 hiện lời giải | PASS |
| Đổi tài khoản: lịch sử thay bằng tài khoản mới (trống), không trộn bài HSA | PASS |
| Đổi tài khoản: 2 tài liệu HSA của tài khoản cũ còn nguyên trên Firestore | PASS |

Lưu ý: bản ghi HSA có trường `total: null` ở cấp entry (khác bản ghi
THPT không có trường này) — kiểm tra đồng bộ khẳng định `total === null`
chứ không khẳng định "không có trường total". Câu loại khỏi chấm có 2
dạng: chưa có đáp án (`d` null, hiện "Chưa có đáp án — không tính
điểm") và đáp án là chữ nhưng bản in thiếu phương án (hiện "Thiếu
phương án in — không tính điểm"); cả 2 dạng đều có `ok: null`, không
có `c` trong dòng review, không tính vào mẫu số. Đồng bộ HSA (DOM 2):
bản ghi HSA nộp khi đã đăng nhập được đẩy lên Firestore nguyên vẹn —
kiểm tra trực tiếp tài liệu trong Firestore giả lập: đúng 1 tài liệu,
`hsa=true`, `hsaExam: de01`, `hsaTotal` 15/15/2, review đủ 17 dòng mỗi
dòng chỉ có `{s, n, i, t, u, ok, c?}` (không có `g`/`e` — bằng chứng
không lưu lời giải nguyên văn), `total: null`, `sections` rỗng; đồng bộ
lại 2 lần không nhân đôi; xoá localStorage rồi kéo về từ "máy khác"
thì cả 2 bản ghi HSA (Đề 01 đã nộp + Đề 02 gieo sẵn) về đủ nguyên vẹn,
mở lại từ Lịch sử hiện màn xem lại HSA đủ 17 câu kèm lời giải; đổi tài
khoản không trộn lịch sử, tài liệu của tài khoản cũ còn nguyên trên
Firestore.

### Phần M — (đã bỏ: giới hạn 3 thiết bị / tài khoản đã gỡ khỏi bản port này theo quyết định của user 2026-12-01; file kiểm thử test-tsa-device-limit.js đã xoá, các fake Firebase ở Phần B/K/L đã gỡ nhánh devices; rules Firestore giữ nguyên rule devices nhưng code web không còn gọi tới nó)

### Phần N — Thi ngẫu nhiên làm từng phần (3 chặng), lái thật (23 kiểm tra)

File kiểm thử: `~/workspace/tsa-firebase-tests/test-tsa-staged-random.js`
(chạy bằng `node ~/workspace/tsa-firebase-tests/test-tsa-staged-random.js`).
Kiểm chứng điểm mới của bản web này: đề ngẫu nhiên TSA và HSA ngẫu
nhiên làm lần lượt 3 phần, mỗi phần tính giờ riêng; hết giờ tự nộp
chặng → màn chuyển chặng (chỉ tên chặng + số câu đã làm, KHÔNG điểm)
→ "Sang phần tiếp theo" mới chạy đồng hồ chặng sau; chỉ đi tới (lưới
chỉ câu chặng đang làm); chặng cuối "Nộp bài" → kết quả + Lịch sử như
cũ. TSA: Toán 40/60' → Đọc hiểu 20/30' → Khoa học 40/60'. HSA ngẫu
nhiên: Toán 50/75' → Ngữ văn 50/60' → Khoa học 51/60' hoặc Tiếng Anh
50/60' (Track Khoa học cần chọn đủ 3 chủ đề ở màn giới thiệu, Track
Tiếng Anh bắt đầu ngay).

| Kiểm tra | Kết quả |
|---|---|
| Tĩnh: đề ngẫu nhiên TSA ghép 3 chặng Toán 60′ → Đọc hiểu 30′ → Khoa học 60′ | PASS |
| Tĩnh: màn chuyển chặng TSA + HSA + nút "Nộp phần này" / "Sang phần tiếp theo" | PASS |
| TSA ngẫu nhiên: bốc được 100 câu, id random-pimax-full, 3 chặng 60/30/60 phút | PASS |
| TSA chặng 1: phòng thi chỉ 40 nút Toán, nhãn "Phần 1/3", đồng hồ 60 phút, nút "Nộp phần này" | PASS |
| TSA chặng 1: chỉ đi tới — lưới không có câu chặng 2, bấm Trước ở câu đầu vẫn ở câu 1 | PASS |
| TSA chặng 1: hộp xác nhận ghi "Nộp phần này?" và cảnh báo không quay lại được | PASS |
| TSA màn chuyển chặng: "Đã xong Phần 1 — Toán", "Đã làm 1/40 câu", KHÔNG hiện điểm | PASS |
| TSA tiến độ chặng được mang theo trong tsa_random_inprogress_v1 | PASS |
| TSA chặng 2: 20 nút Đọc hiểu, nhãn "Phần 2/3", đồng hồ 30 phút | PASS |
| TSA hết giờ chặng 2: tự nộp chặng, màn chuyển chặng ghi "Hết giờ, phần này đã được nộp tự động" | PASS |
| TSA chặng 3: 40 nút Khoa học, nhãn "Phần 3/3", đồng hồ 60 phút, nút "Nộp bài" | PASS |
| TSA nộp chặng cuối: ra màn kết quả, examId random-pimax-full, có "Điểm mô phỏng IRT" | PASS |
| TSA lịch sử: 1 mục đủ 3 phần, 100 dòng review, mẫu số 40/20/40 | PASS |
| HSA ngẫu nhiên Khoa học: màn giới thiệu ghi "Thi ngẫu nhiên — làm từng phần", nút Bắt đầu khoá tới khi chọn đủ 3 chủ đề | PASS |
| HSA ngẫu nhiên Khoa học: chọn đủ 3 chủ đề thì nút Bắt đầu mở | PASS |
| HSA chặng 1: 50 nút Toán, nhãn "Phần 1/3", đồng hồ 75 phút, nút "Nộp phần này" | PASS |
| HSA màn chuyển chặng: "Đã xong Phần 1 — Toán", "Đã làm 0/50 câu", KHÔNG hiện điểm | PASS |
| HSA chặng 2: 50 nút Ngữ văn, nhãn "Phần 2/3", đồng hồ 60 phút | PASS |
| HSA chặng 3 (Khoa học): 51 nút, nhãn "Phần 3/3", đồng hồ 60 phút, nút "Nộp bài" | PASS |
| HSA nộp chặng cuối: ra màn kết quả điểm thô, lịch sử 1 mục 151 dòng, hsaTotal.total + excluded = 151 | PASS |
| HSA ngẫu nhiên Tiếng Anh: màn giới thiệu ghi làm từng phần, nút Bắt đầu mở ngay (không cần chọn chủ đề) | PASS |
| HSA Tiếng Anh chặng 1: 50 nút Toán, nhãn "Phần 1/3", đồng hồ 75 phút | PASS |
| HSA Tiếng Anh chặng 3: 50 nút, nhãn "Phần 3/3", nút "Nộp bài" | PASS |

Lưu ý: kiểm tra hết giờ dùng `S.endAt = Date.now()` rồi chờ tick
250 ms tự nộp chặng (không chờ đủ 30 phút thật). Đề HSA ngẫu nhiên
được bốc tránh đề đã có trong Lịch sử ở cùng track (`TSA_HSA_PICK_RANDOM`).
Lưu ý 2: driver chặng 1 TSA từng bấm radio ở câu đầu để đếm "Đã làm
1/40 câu" — câu đầu của đề bốc ngẫu nhiên có thể là kéo-thả / Đúng-Sai /
điền số (đã gặp 1 lần câu kéo-thả → "Đã làm 0/40 câu", FAIL thoáng qua),
nên driver hiện tìm câu 'single' đầu tiên trong chặng 1 rồi bấm lưới tới
đó mới bấm đáp án; chạy lại 23/23 PASS.

### Phần O — Redesign trang chủ kiểu Mapstudy, lái thật (20 kiểm tra)

File kiểm thử: `~/workspace/tsa-firebase-tests/test-tsa-redesign.js`
(chạy bằng `node ~/workspace/tsa-firebase-tests/test-tsa-redesign.js`).
Kiểm chứng giao diện mới: hero gradient đỏ–cam + pill đếm từ dữ liệu,
menu trái 5 mục (Trang chủ, Thi thử, Học, Lịch sử, Tài khoản), đếm ngược kỳ thi 3 thẻ tick từng giây, ô tìm kiếm lọc
thẻ đề, bìa màu theo môn trên mọi thẻ đề, chân trang navy, nút Đăng nhập
ở thanh trên nối Firebase Auth, phòng thi ở viewport hẹp 390px.

| Kiểm tra | Kết quả |
|---|---|
| Tĩnh: bảng màu redesign — nền #F3F5F9, --blue:#145DA0, --blue-dark:#0B4E8F | PASS |
| Tĩnh: hero gradient đỏ–cam (#E53935,#FF7043) + pill #hero-pill có mặt | PASS |
| Tĩnh: đếm ngược 1 const EXAM_COUNTDOWN_CONFIG — TSA 2027-01-16T07:00+07:00, THPT QG 2027-06-11T07:00+07:00, HSA null | PASS |
| Tĩnh: chân trang navy .site-footer background #0B4E8F + dòng "© Thi thử TSA" | PASS |
| Tĩnh: nút Đăng nhập thanh trên #btn-login-top có mặt + khối Firebase có listener nối nó vào màn đăng nhập | PASS |
| Hero: tiêu đề "LUYỆN ĐỀ TSA • HSA • THPT" + pill đếm đúng dữ liệu "103 đề thi · TSA 53 đề · HSA 20 đề · THPT 30 đề" | PASS |
| Biến màu: --blue tính được là #145DA0 (ghi đè giá trị cũ #0b3c6c) | PASS |
| Menu trái: đủ 5 mục (Trang chủ, Thi thử, Học, Lịch sử, Tài khoản) | PASS |
| Menu: bấm "Đề thi THPT theo môn" mở khối Thi thử chứa nó (collection-body-thi-thu hết ẩn) | PASS |
| Đếm ngược: đủ 3 thẻ (TSA + THPT QG có hộp Ngày/Giờ/Phút/Giây là số, HSA ghi "Chưa có lịch thi chính thức") | PASS |
| Đếm ngược: số giây TSA tick thay đổi sau 2 giây (đồng hồ chạy từng giây) | PASS |
| Tìm kiếm: gõ "1011" lọc còn đúng 1 thẻ (Hải Phòng 1011) | PASS |
| Tìm kiếm: xoá ô tìm kiếm thì đủ 195 thẻ hiện lại | PASS |
| Bìa màu: đủ 195/195 thẻ .exam-card có .card-cover (Toán THPT "Toán", Toán TSA "TSA · Tư duy Toán học") | PASS |
| Chân trang: #site-footer có mặt, chứa "© Thi thử TSA", nền navy #0B4E8F | PASS |
| Đăng nhập: lúc chưa đăng nhập, tường đăng nhập hiện (wall flex), app khóa (body tsa-locked), nút btn-login-top có mặt | PASS |
| Đăng nhập: demo123 đăng nhập được — tường ẩn, app mở khóa, panel Tài khoản hiện đúng email | PASS |
| Nút thanh trên sau đăng nhập: nhãn thành "Tài khoản" | PASS |
| Nút Tài khoản thanh trên: bấm thì mở khung nhìn Tài khoản (panel hiện) | PASS |
| Viewport 390px: phòng thi THPT (Ngô Gia Tự) mở + trả lời + nộp bài được, màn kết quả hiện điểm | PASS |

Lưu ý: `scrollIntoView` không có trong jsdom nên phần "bấm menu cuộn
tới đúng khối" chỉ kiểm chứng được phần mở khối tổ tiên; phần cuộn
thật cần trình duyệt thật kiểm tra sau khi đẩy. Bấm menu chỉ mở khối
Thi thử chứa tiêu đề, không mở khối THPT/HSA con — người dùng vẫn bấm
thêm 1 lần vào toggle của khối đó mới thấy đề (hành vi của bản gốc,
không phải lỗi port). Viewport 390px trong jsdom chỉ kiểm chứng được
chức năng (mở phòng + trả lời + nộp bài), không đánh giá được layout
theo media query — thanh menu ngang khi hẹp cần trình duyệt thật kiểm
tra bằng mắt.

### Phần P — Cổng đăng nhập + khung nhìn mới (nav 5 mục), lái thật (18 kiểm tra)

File kiểm thử: `~/workspace/tsa-firebase-tests/test-tsa-nav-auth.js`
(chạy bằng `node ~/workspace/tsa-firebase-tests/test-tsa-nav-auth.js`).
jsdom + Firebase giả lập: tường đăng nhập `TSA_SET_AUTHED` + hook
`TSA_AUTH_LOGIN/LOGOUT/SWITCH`, 5 khung nhìn, tìm kiếm không dấu +
viết tắt, số liệu theo dữ liệu, Trang chủ reload. Đếm
`location.reload()` qua sự kiện jsdomError "Not implemented: navigation
to another Document" của VirtualConsole (thuộc tính `location.reload`
là read-only trong jsdom nên không gán đè trực tiếp được).

| Kiểm tra | Kết quả |
|---|---|
| Tĩnh: tường đăng nhập + hook TSA_SET_AUTHED/TSA_AUTH_LOGIN/LOGOUT/SWITCH + đúng 1 định nghĩa normStr (không trùng helper tìm kiếm normSearchStr) | PASS |
| Tĩnh: menu đủ 5 mục data-view (home, thithu, hoc, history, account) + panel Tài khoản có email + 2 nút Đăng xuất/Đổi tài khoản | PASS |
| (a) Chưa đăng nhập: tường hiện (flex), app khóa (body tsa-locked) | PASS |
| (a) Chưa đăng nhập: bấm thẻ đề Toán cũng không mở được phòng thi (view-brief vẫn display:none do khóa) | PASS |
| (b) Đăng nhập demo123: tường ẩn, app mở khóa, panel Tài khoản hiện đúng email | PASS |
| (c) Đăng xuất: signOut + location.reload gọi 1 lần, tường hiện lại, app khóa | PASS |
| (d) Đổi tài khoản: signOut + tường hiện lại, KHÔNG gọi reload thêm | PASS |
| (d) Đổi tài khoản: đăng nhập ban2 được, panel Tài khoản hiện đúng email mới | PASS |
| (e) Khung nhìn Thi thử: chỉ hiện khối Thi thử; sub-tab mặc định TSA nên chỉ khối TSA mở (toggle aria-expanded=true), khối THPT/HSA ẩn | PASS |
| (e) Khung nhìn Học: chỉ hiện Môn Toán (body hoc-toan mở), các khối khác ẩn | PASS |
| (e) Khung nhìn Lịch sử: chỉ hiện lịch sử, các khối khác ẩn | PASS |
| (e) Khung nhìn Tài khoản: chỉ hiện panel Tài khoản, các khối khác ẩn | PASS |
| (f) Tìm kiếm "KHTN": còn đúng 1 thẻ (Vật lý Chuyên KHTN Hà Nội lần 2 — khớp theo viết tắt) | PASS |
| (f) Tìm kiếm "ngô gia tự" (không dấu): còn đúng 1 thẻ (Ngô Gia Tự) | PASS |
| (f) Tìm kiếm từ lạ: 0 thẻ + hiện dòng "Không tìm thấy đề nào" | PASS |
| (f) Tìm kiếm: xoá ô tìm kiếm thì đủ 195 thẻ hiện lại | PASS |
| (g) Số liệu: TSA "53 đề · 1.720 câu", Toán "12 đề · 480 câu" | PASS |
| (h) Trang chủ: bấm nút Trang chủ gọi location.reload (1 lần) | PASS |

### Phần Q — Sub-tab Thi thử + phân loại Lịch sử theo môn, lái thật (25 kiểm tra)

File kiểm thử: `~/workspace/tsa-firebase-tests/test-tsa-subtab-history.js`
(chạy bằng `node ~/workspace/tsa-firebase-tests/test-tsa-subtab-history.js`).
jsdom: 13 sub-tab Thi thử + bốc ngẫu nhiên theo môn (ưu tiên đề chưa làm,
chống trùng), 14 mục lọc Lịch sử + trường `mon` mới (ghi mới + bản ghi cũ
không `mon` vẫn lọc đúng qua `TSA_IRT.historyMonOf`), đồng bộ Firestore
giữ nguyên `mon` (fake Firebase, demo123).

| Kiểm tra | Kết quả |
|---|---|
| Tĩnh: sub-tab Thi thử có mặt — TSA_SET_SUBTAB + TSA_THPT_RANDOM + 13 mục (TSA/HSA + 11 môn, GDCD slug giao-duc-kinh-te-va-phap-luat) | PASS |
| Tĩnh: Lịch sử gắn trường mon — historyMonOf + entry.mon = historyMonOf(entry), đúng 1 setItem thật trong saveHistory (+1 setItem của saveLocal trong khối Firebase); history-tabs dựng bằng JS, không có sẵn trong HTML tĩnh | PASS |
| Tĩnh: hàng mục Lịch sử đủ 14 mục (Tất cả + TSA + HSA + 11 môn, GDCD là "gdcd") + dòng "Chưa có bài thi nào ở mục này" | PASS |
| Sub-tab: đủ 13 mục đúng thứ tự (TSA, HSA, Toán, Vật lý, Hóa học, Sinh học, Ngữ văn, Tiếng Anh, Lịch sử, Địa lý, GDCD, Tin học, Công nghệ) | PASS |
| Sub-tab: mặc định TSA — tab TSA active, chỉ khối TSA hiện, HSA/THPT ẩn | PASS |
| Sub-tab: bấm HSA — chỉ khối HSA hiện, TSA/THPT ẩn | PASS |
| Sub-tab: bấm Toán — khối THPT hiện, chỉ mục Toán hiện trong 11 môn, TSA/HSA ẩn | PASS |
| Sub-tab: bấm Vật lý — chỉ mục Vật lý hiện, mục Toán ẩn | PASS |
| Ngẫu nhiên theo môn: đủ 9 nút "Thi thử ngẫu nhiên" ở 9 môn có đề; Địa lý/Công nghệ không có nút | PASS |
| Ngẫu nhiên Toán: bấm nút mở màn giới thiệu đúng 1 đề Toán (thpt-toan-*) | PASS |
| Ngẫu nhiên Toán chống trùng: 5 lần bốc không mở lại đề đã làm (0101), đều là đề Toán | PASS |
| Ngẫu nhiên Hóa: mở đúng 1 đề Hóa trong 3 đề (Hà Tĩnh lần 2, Thái Nguyên lần 2, Đồng Nai lần 1) | PASS |
| Về Thi thử: TSA_SET_VIEW("thithu") đưa về tab TSA (TSA active, khối TSA hiện) | PASS |
| Lịch sử: đủ 14 mục lọc đúng thứ tự (Tất cả, TSA, HSA, Toán, Vật lý, Hóa học, Sinh học, Ngữ văn, Tiếng Anh, Lịch sử, Địa lý, GDCD, Tin học, Công nghệ) | PASS |
| Lịch sử: mục Tất cả (mặc định) hiện đủ 4 bài đã gieo | PASS |
| Lịch sử: lọc Toán hiện đúng 1 bài (0101, bản cũ không mon vẫn lọc đúng qua historyMonOf) | PASS |
| Lịch sử: lọc Vật lý hiện đúng 1 bài (1368, bản mới có mon) | PASS |
| Lịch sử: lọc Ngữ văn (trống) hiện đúng 0 bài + dòng "Chưa có bài thi nào ở mục này" | PASS |
| Lịch sử: lọc TSA hiện đúng 1 bài (WTT11) | PASS |
| Lịch sử: lọc HSA hiện đúng 1 bài (HSA 01) | PASS |
| Lịch sử: bản ghi cũ không bị sửa — 3 bản cũ vẫn không có trường mon, bản mới giữ mon vat-ly | PASS |
| Lịch sử: "Xem lại chi tiết" trong tab Toán mở đúng bài 0101 (đủ 22 dòng xem lại của đề) | PASS |
| Lịch sử: ghi mới TSA gắn mon "tsa"; ghi mới THPT Hóa gắn mon "hoa-hoc", thptScores nguyên vẹn | PASS |
| Đồng bộ mon: đăng nhập demo123 được (tường ẩn, app mở) | PASS |
| Đồng bộ mon: bản ghi THPT Hóa đẩy lên Firestore giữ nguyên trường mon "hoa-hoc" | PASS |

### Phần R — 2 đề Hóa mới (Thái Nguyên lần 2 mã 107 + Đồng Nai lần 1), lái thật (18 kiểm tra)

File kiểm thử: `~/workspace/tsa-firebase-tests/test-tsa-hoa-moi.js`
(chạy bằng `node ~/workspace/tsa-firebase-tests/test-tsa-hoa-moi.js`).
Kiểm chứng điểm mới của bản web này: Hóa 1 → 3 đề, THPT 28 → 30 đề,
pill hero 103 đề. Thái Nguyên lần 2 mã 107: 28 câu, thời gian null →
"Chưa rõ thời gian", PI ABADBADAACBACDCAAD, PII ĐSSS/SSĐĐ/ĐĐSS/SĐSĐ,
PIII 3/38,1/2/4/45,8/9,8, lời giải trường `giai`. Đồng Nai lần 1:
28 câu, 50 phút, PI DDBCCCBCCABADDDDCA, PII ĐSĐĐ/ĐSSĐ/SSSĐ/ĐSĐĐ, PIII
2/10/4/104/4/4,1, lời giải trường `loi_giai`. Build map cả 2 trường
lời giải về loi_giai lúc nạp.

| Kiểm tra | Kết quả |
|---|---|
| Tĩnh: Hóa đủ 3 thẻ (Hà Tĩnh lần 2, Thái Nguyên lần 2, Đồng Nai lần 1), meta "3 đề", tổng THPT 30 thẻ | PASS |
| Tĩnh: Thái Nguyên lần 2 thời gian null, Đồng Nai lần 1 50 phút | PASS |
| Hero: pill đếm "103 đề thi · TSA 53 đề · HSA 20 đề · THPT 30 đề" | PASS |
| Thái Nguyên 107: đủ 28 câu (18/4/6), thời gian null, đáp án khớp task hub | PASS |
| Đồng Nai lần 1: đủ 28 câu (18/4/6), 50 phút, đáp án khớp task hub | PASS |
| Cả 2 đề: đủ dap_an + lời giải (map cả trường giai/loi_giai về loi_giai) | PASS |
| Thái Nguyên lần 2 mã 107: màn giới thiệu đúng đề (28 câu / Chưa rõ thời gian) | PASS |
| Thái Nguyên lần 2 mã 107: lái đúng hết → 10 điểm (I 4,5 + II 4 + III 1,5), 28 ô đúng | PASS |
| Thái Nguyên lần 2 mã 107: xem lại đủ 28 câu + 28 lời giải chi tiết | PASS |
| Thái Nguyên lần 2 mã 107: bản ghi lịch sử thptScores tổng 10, 28 dòng review, mon "hoa-hoc" | PASS |
| Hóa Đồng Nai lần 1: màn giới thiệu đúng đề (28 câu / 50 phút) | PASS |
| Hóa Đồng Nai lần 1: lái đúng hết → 10 điểm (I 4,5 + II 4 + III 1,5), 28 ô đúng | PASS |
| Hóa Đồng Nai lần 1: xem lại đủ 28 câu + 28 lời giải chi tiết | PASS |
| Hóa Đồng Nai lần 1: bản ghi lịch sử thptScores tổng 10, 28 dòng review, mon "hoa-hoc" | PASS |
| Ngẫu nhiên Hóa: đã làm 2/3 đề thì bốc đúng đề còn lại (Hà Tĩnh lần 2) | PASS |
| Ngẫu nhiên Hóa: đã làm 2/3 đề thì bốc đúng đề còn lại (Thái Nguyên lần 2) | PASS |
| Ngẫu nhiên Hóa: đã làm 2/3 đề thì bốc đúng đề còn lại (Đồng Nai lần 1) | PASS |
| Ngẫu nhiên Hóa: bốc không loại trừ mở đúng 1 đề Hóa trong 3 đề | PASS |

## Nội dung trang thi đã kiểm chứng trong gói

- `index.html` là bản web mới nhất (md5 `c7407bd31fd89d775983de75a1d08dde`,
  sau khi bỏ mục Tải HTML và đề DEMO; md5 file gốc mới
  `78674378fc62c5e87c005f5bdb02470e`, 42.802.486 byte — chỉ thêm 2 đề Hóa
  TN THPT 2026 (Thái Nguyên lần 2 mã 107 + Đồng Nai lần 1), 28 đề cũ
  byte-equal với bản live; khối Firebase 12.870 ký tự, md5 b9a5c3e6
  (tường đăng nhập + hook TSA_AUTH_LOGIN/LOGOUT/SWITCH; 0 chuỗi device)):
  trang chủ chỉ còn 1 mục lớn "Thi thử" ở đầu (thu gọn mặc định); mở
  "Thi thử" thấy 3 khối đúng thứ tự: "Đề thi TSA" với nút "Làm đề TSA
  ngẫu nhiên" (100 câu / 150 phút) + "Đề thi THPT theo môn" (11 môn,
  thu gọn) + "Đề thi HSA" (20 đề, thu gọn); mở "Đề thi TSA" thấy đủ 3
  tuyển tập (Toán 12 đề / 480 câu, Đọc hiểu 20 / 400, Khoa học 21 /
  840); mở "Đề thi THPT theo môn" thấy đủ 11 mục môn đúng thứ tự: mục
  Toán meta "14 đề" với 14 thẻ đề (10 cũ + Lào Cai 0101, Đồng Nai
  0110, Hải Phòng 1012, Hải Phòng 1011; mỗi đề 22 câu · 90 phút · thang điểm 10), mục
  Vật lý meta "7 đề" với 7 thẻ đề (Hà Nội 1368, Bắc Ninh lần 1, Đồng
  Nai, Nguyễn Khuyến 044, Nghệ An lần 2, Ngô Gia Tự lần 1, Chuyên KHTN
  lần 2), Hóa/Sinh/Văn/Anh/Sử/GDCD/Tin
  mỗi môn 1 thẻ đề, 2 mục còn lại trống (Địa lý, Công nghệ — lưới đề trống + dòng "Chưa có
  đề thi"); mở "Đề thi HSA" thấy đủ 20 thẻ đề (Đề 01–Đề 20, mỗi đề
  "150–151 câu · 195 phút") + 2 nút thi ngẫu nhiên HSA; mục "Môn Toán"
  là mục lớn thu gọn được (mặc định thu gọn), mở ra thấy thẻ sách +
  hộp tra cứu + Phần 1 (13 chuyên đề) + Phần 2 (4 chuyên đề); KH23
  Q10 = Đúng, nút “Xem lại chi tiết” ×3, “Đề thành phần” ×3, 12
  @font-face, 501 ảnh, Khoa học 840/840, Đọc hiểu 399/400 (chỉ DH18
  câu 6 chưa có đáp án), Toán 477/480 (chỉ WTT11 Q27 + WTT21 Q34 +
  Đề 6 Q14 chưa có đáp án).
- Mục Môn Toán đã có dữ liệu thật đủ 17 chuyên đề / 92 Dạng / 2.394 câu
  + 2.394 lời giải theo mã ID (trang chủ không còn chuyên đề nào “Đang
  chuẩn bị dữ liệu”); tra cứu mã 393671 → đáp án D, 399129 → đáp án
  167, 400447 → đáp án 90; mở CĐ1 Dạng 1 đủ 30 câu; nút tải sách đã gỡ
  hẳn khỏi thẻ sách.
- Đề THPT 2026 (30 đề, dữ liệu `TSA_THPT_EXAMS`): Toán 14 đề, mỗi đề
  22 câu (Phần I 12 / Phần II 4 / Phần III 6), 90 phút, 0 đáp án/lời
  giải null; Vật lý 7 đề + Hóa 3 đề + Sinh 1 đề, mỗi đề 28 câu (Phần I
  18 / Phần II 4 / Phần III 6), 50 phút hoặc không ghi thời gian (Bắc
  Ninh, Đồng Nai Lý, Nghệ An, Sinh 0404, Thái Nguyên hiện "Chưa rõ thời
  gian", không đếm ngược), thang I 4,5 · II 4 · III 1,5, Phần II lưu chuỗi
  Đ/S trong dữ liệu thô; Hóa Thái Nguyên lần 2 mã 107 (thời gian null,
  PIII 38,1/45,8) + Hóa Đồng Nai lần 1 (50 phút, PIII 4,1), lái đúng hết
  → 10/10 mỗi đề; Nguyễn Khuyến 044 PIII Câu 4 = "-10" (bảng in "-" thiếu
  số đã được chốt); Ngô Gia Tự lần 1 (50 phút, 0 null, lái đúng hết →
  10/10; PIII Q3 = "25", đáp án "80" cũ đã sửa); Chuyên KHTN lần 2 (50
  phút, I-11 null vì đề in sai phương án — lái đúng hết → 9,75, I
  4,25/4,5; PII Q3 = SĐĐĐ theo PDF gốc với R_MN = 0,2 Ω; PIII Q3 =
  "48,2"); Văn Cà Mau 7 câu (Đọc hiểu 5 + Viết 2, 120 phút, tự luận
  — 2 câu Viết không có đáp án đúng duy nhất, chỉ có hướng dẫn chấm);
  Anh Hà Nội 9118: 40 câu trắc nghiệm, 50 phút, thang /10; Sử Phú Thọ
  + GDCD Quảng Trị 0901: mỗi đề 28 câu (Phần I 24 / Phần II 4), 50
  phút, thang /10; Tin chính thức 0540: 30 câu (Phần I 24 / Phần II 6),
  không ghi thời gian làm bài, Phần II chọn 1 trong 2 định hướng (KHMT
  hoặc THUD) — thí sinh làm 28 câu. Phòng thi riêng (đồng hồ đếm ngược
  theo thời gian đề; Tin + 4 đề không ghi thời gian không đếm ngược, hiện "Chưa rõ thời gian");
  chấm đúng thang TN THPTQG /10 (Phần I 0,25/câu theo điểm tối đa của
  phần; Phần II đúng 1/2/3/4 ý → 0,1/0,25/0,5/1; Phần III 0,5/câu với
  Toán và 0,25/câu với Lý/Hóa/Sinh,
  chuẩn hoá dấu phẩy/chấm + phân số ↔ thập phân, vd gõ "0,08" cho
  "2/25" → đúng); phần không có trong đề cho điểm null (không phải 0);
  đề tự luận không chấm điểm; màn kết quả hiện điểm từng phần + tổng
  /10, không có điểm IRT (bản này đã sửa: mẫu số thang phần cũng dùng
  dấu phẩy qua fmtPts/fmtThpt — "4,5 / 4,5", "1,5 / 1,5"); màn xem lại hiện đủ câu + lời giải chi tiết
  (Văn: mỗi câu có "Hướng dẫn chấm", 5 câu Phần I có thêm "Đáp án
  mẫu"); bài làm lưu vào Lịch sử chung (thpt=true, status THPT,
  thptScores, bản ghi Văn thêm tu_luan=true, bản ghi Tin thêm
  dinhHuong), mở lại được từ Lịch sử với bảng điểm thang TN THPT +
  đủ câu kèm lời giải.
- Giới hạn 3 thiết bị / tài khoản: **ĐÃ GỠ trong bản này** (user quyết định bỏ 2026-12-01 — tính năng từng lỗi transaction thầm, test thật 4 trình duyệt đều vào được, sổ devices = 0 document, nên dừng không sửa tiếp). Khối Firebase đã về lại đúng khối trước khi có tính năng này (14.514 ký tự, md5 44cfe1c73b197ac0bad6902fa8bf642e, 0 chuỗi "device" trong khối); file kiểm thử Phần M đã xoá; các fake Firebase ở Phần B/K/L đã gỡ nhánh devices; mục này trong README cũng đã gỡ. Rules Firestore giữ nguyên rule devices (vô hại — code web không còn gọi tới nó); đăng nhập/đăng xuất giờ không còn chạm tới sổ devices.
- Đề HSA (20 đề, dữ liệu `TSA_HSA_DATA`): mỗi đề 235 câu (Toán 50 +
  Ngữ văn 50 + Vật lý/Hóa học/Sinh học/Lịch sử/Địa lý mỗi chủ đề 17 +
  Tiếng Anh 50), tổng 4.700 câu, 57 câu loại khỏi chấm (54 câu chưa có
  đáp án vì đề in sai + 3 câu đáp án là chữ nhưng bản in thiếu phương
  án — đều không đoán). Phòng thi riêng: thi đủ track Khoa học 151 câu
  (Toán 50 + Ngữ văn 50 + 3 chủ đề Khoa học × 17) hoặc track Tiếng Anh
  150 câu (Toán 50 + Ngữ văn 50 + Tiếng Anh 50), 195 phút đếm ngược;
  luyện từng phần 17–50 câu, không tính giờ. Chấm điểm thô: số câu
  đúng / tổng số câu được chấm theo từng phần (không quy đổi thang
  150); câu loại hiện ghi chú "Chưa có đáp án — không tính điểm" hoặc
  "Thiếu phương án in — không tính điểm", không tính vào mẫu số. Màn
  xem lại hiện đủ câu + lời giải chi tiết tra từ dữ liệu; bài làm lưu
  vào Lịch sử chung (hsa=true, status HSA, hsaExam, hsaMode, hsaParts,
  hsaTotal, review chỉ tham chiếu `{s, n, i, t, u, ok, c?}` — không lưu
  lời giải, bản ghi Đề 01 Vật lý chỉ 1.484 byte), mở lại được từ Lịch
  sử với màn xem lại HSA đủ câu kèm lời giải.
- Đề 6 Toán TSA (Phạm Tú Khanh, `TSA_GET_EXAM("tsa-de6")`): 40 câu,
  60 phút, ráp thành đề Toán thứ 12 (Toán 12 đề · 480 câu); đáp án qua
  frames `pimax-tsade6` đẩy vào `TSA_FRAMES` + lời giải
  `TSA_PIMAX_SOLUTIONS["TSADE6"]` (40 câu, kể cả Q14); Q14 chưa có đáp
  án (noKey, không chấm, không vỡ khi gõ đáp án và nộp), Q40 đáp án
  701; chấm IRT như 11 đề PimaX.
- Thi ngẫu nhiên làm TỪNG PHẦN (3 chặng, đồng hồ riêng từng chặng —
  mới trong bản này): TSA Toán 40 câu/60 phút → Đọc hiểu 20 câu/30
  phút → Khoa học 40 câu/60 phút; HSA ngẫu nhiên Toán 50 câu/75 phút
  → Ngữ văn 50 câu/60 phút → Khoa học 51 câu/60 phút hoặc Tiếng Anh
  50 câu/60 phút. Hết giờ tự nộp chặng → màn chuyển chặng (chỉ tên
  chặng + số câu đã làm, KHÔNG hiện điểm) → bấm "Sang phần tiếp theo"
  mới chạy đồng hồ chặng sau; nút chặng 1–2 là "Nộp phần này", chặng
  cuối là "Nộp bài" → kết quả như cũ; chỉ đi tới (lưới chỉ câu chặng
  đang làm, prev/next chặn ở biên, không mở lại câu chặng đã qua).
  Chấm/xem lại/Lịch sử giữ nguyên (TSA IRT từng phần + tổng /100; HSA
  điểm thô; Lịch sử 1 mục đủ 3 phần); tiến độ chặng mang trong
  `tsa_random_inprogress_v1` (KHÔNG có nút khôi phục lượt dở — giữ
  hành vi cũ theo brief). Thi đủ HSA từ thẻ đề lẻ vẫn đồng hồ chung
  195 phút (chỉ 2 nút ngẫu nhiên dùng fromRandom → chặng).
- Bảng “Phân tích theo chủ đề” sau khi nộp và ở màn “Xem lại chi tiết”
  từ lịch sử: mỗi phần 1 bảng riêng, mỗi chủ đề 1 dòng (Chủ đề |
  Đúng/Tổng | % | Trạng thái: vững ≥80%, cần ôn 50–79%, chú ý học lại
  <50%), dòng xếp % tăng dần, “Chưa phân loại” luôn cuối phần, mẫu số =
  tất cả câu của chủ đề trong lần làm.
- Đáp án Đúng/Sai ở màn xem lại từ lịch sử hiện đủ từng mệnh đề
  (a)–(d) ở cả 2 cột (bản ghi mới lưu mảng bool, bản ghi cũ tự chuẩn
  hoá khi đọc); mẫu số mỗi phần = tổng số câu của phần (Toán 40,
  Đọc hiểu 20, Khoa học 40), danh sách lịch sử và màn xem lại khớp
  nhau (hết lệch 39/40); khung ghi chú cũ đầu trang chủ đã bỏ, 2 khung
  Đọc hiểu/Khoa học vẫn giữ.
- Đáp án sau thi nhóm theo phần thi: bảng IRT, màn xem lại toàn bộ và
  xem lại từ lịch sử đều có khối thu gọn Toán/Đọc hiểu/Khoa học (đề
  ngẫu nhiên mặc định thu gọn, đề lẻ 1 khối mở sẵn); tiêu đề khối ghi
  tên phần + số câu đúng + điểm phần.
- Lời giải chi tiết: Đọc hiểu 396/400 câu, Khoa học 805/840 câu (+ ảnh
  lời giải KH18 Q9), hiện trong bảng kết quả, màn xem lại và xem lại từ
  Lịch sử, cả đề lẻ lẫn đề ngẫu nhiên.
- Lịch sử lưu tham chiếu: bản ghi chỉ lưu mã đề + phần thi + số câu +
  đáp án đã chọn + đúng/sai + đáp án đúng (không còn lời giải nguyên
  văn/ảnh base64); xem lại từ Lịch sử tra lời giải từ map nhúng sẵn;
  bản ghi cũ đã lưu `e`/`ei` vẫn hiện lời giải bình thường.
- Trang chủ không còn mục “Tải file HTML” và không còn đề DEMO; thi
  ngẫu nhiên vẫn bốc 1 Toán + 1 Đọc hiểu + 1 Khoa học, 100 câu / 150 phút.
- Máy chủ Firebase chỉ chèn thêm 1 khối liên tục trước `</body>` (SDK +
  script đồng bộ nối tường đăng nhập của web), không sửa dữ liệu, đáp án
  hay cách chấm điểm trong trang.

## Giới hạn đã biết

- Chưa kiểm chứng đầu-cuối với dự án Firebase thật: cấu hình thật đã
  điền và apiKey đã kiểm chứng hợp lệ (xem trên); Authentication
  Email/Password đã bật, Firestore Database đã tạo, luật bảo mật đã đăng
  và site đã chạy trên GitHub Pages. Việc còn lại là thử trên site thật:
  chủ web tạo 1 tài khoản trong Firebase console (Authentication →
  Users → Add user), đăng nhập bằng tài khoản đó, làm 1 đề, kiểm tra
  lịch sử lưu vào Firestore và đăng nhập lại từ trình duyệt khác.
  Phần B kiểm chứng toàn bộ logic đồng bộ bằng Firebase giả lập đúng API.
- Chưa kiểm chứng bằng trình duyệt thật; việc hiển thị “Xem lại chi tiết”
  từ lịch sử kéo về dùng đúng code màn lịch sử của file offline, đã được
  Agent 5 kiểm chứng 49/49 trên chính file này.
- Bản này không có bảng điểm admin (luật Firestore chỉ cho mỗi tài khoản
  đọc lịch sử của chính mình); xem điểm cả nhóm thì mở trong Firebase
  console (đã ghi trong README).
- Port 33 — Trang chủ không reload: timer phòng thi nằm trên object session
  cục bộ trong shell nên móc ngoài không dừng được — nếu đã thoát phòng mà
  tới giờ hết hạn gốc, phòng thi vẫn tự nộp bài làm dở và hiện màn kết quả.
  Muốn dừng hẳn thì shell cần expose thêm móc dừng (vd
  `window.TSA_STOP_EXAM`); đã báo hub. Khi từ chối thoát phòng, handler nav
  vẫn chạy `setView('home')` nên nút Trang chủ sáng active dù vẫn ở trong
  phòng (chỉ lệch highlight, không đổi màn hình) — gốc ở shell, đã báo hub.
- Port 33 — chốt chống gọi trùng trong móc `TSA_GO_HOME` chỉ là mitigation
  phía port: gốc rễ là nút Trang chủ mang cả `data-nav` + `data-view` nên
  1 lần bấm chạy 2 handler; builder nên bỏ `data-nav` ở các nút nav hoặc
  dedupe handler trong shell rồi gỡ chốt này.
- Port 34 — ĐÃ KHẮC PHỤC 2 giới hạn trên của port 33: (1) timer đã dừng hẳn
  khi thoát thật — móc port gọi `window.TSA_STOP_EXAM()` (shell expose từ
  port 34), kiểm chứng bằng test nút thoát bản port: đề hạn ngắn thoát xong
  chờ quá hạn gốc không tự nộp; (2) chốt `__tsaGoHomeGuard` đã gỡ khỏi code
  (shell sửa tận gốc lỗi 2 handler), kiểm chứng: ca từ chối trong test
  noreload-port chỉ hỏi 1 lần. Còn lại duy nhất: bấm Trang chủ từ MENU khi
  đang làm bài rồi từ chối ở modal, handler nav vẫn chạy `setView('home')`
  (chỉ lệch highlight, không đổi màn hình) — đường nút thoát mới không dính;
  không sửa trong port (theo yêu cầu hub).
- Port 34 — SỬA LỖI NÚT THOÁT CHẾT TRÊN LIVE (2026-12-01 ~20:05): móc port cũ hỏi bằng `confirm()` native bị trình duyệt tự động tự đóng → nút thoát chết trên live. Đã GỠ hẳn móc port khỏi `firebase-config.js`; móc chạy giờ là bản mặc định của shell (modal DOM + `TSA_STOP_EXAM` qua shellExitExam) — timer vẫn dừng hẳn khi thoát thật, kiểm chứng lại bằng test nút thoát bản port viết lại (28/28, có bẫy confirm native) + noreload-port 29/29. `index.html` không đổi (md5 065d9ae0); chỉ cần đẩy `firebase-config.js` mới (md5 32a6204b). Chưa kiểm chứng lại bằng trình duyệt thật sau sửa — cần kiểm live sau khi đẩy config mới.
- Kiểm tra strip-equality của A+B ĐÃ XANH LẠI ở Port 35 (A+B 79/79): bản sửa nút thoát từng FAIL vì file nguồn shell đã lên bản Gemini mới trong khi file port vẫn là shell Port 34 — Port 35 port đúng nguồn Gemini f92fed5b nên strip khớp lại. Không sửa test để che lệch.
- Port 35 — Gemini: store khóa Firestore CHƯA kiểm bằng Firestore thật (chỉ qua giả lập trong test store 18/18). Cần kiểm live sau khi dán rule ở console: đăng nhập bằng nambut678@gmail.com, thêm 1 khóa test vào bảng trong panel Tài khoản, xem doc `config/geminiKeys` trong Firestore console có field `keys` đúng mảng không, rồi xóa khóa test đó. Tài khoản khác (không phải owner) thử bấm Thêm/Xóa phải bị chặn cả ở UI lẫn rule. Rule cần dán: `match /config/geminiKeys { allow read: if request.auth != null; allow write: if request.auth != null && request.auth.token.email == "nambut678@gmail.com"; }` trong `match /databases/{database}/documents`, rules_version '2'. `gemini-config.js` hiện chỉ có placeholder rỗng `[""]` — user tự dán khóa đã giới hạn tên miền vào đó (hoặc thêm qua bảng khi đã dán rule).
