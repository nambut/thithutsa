# TSA — Web luyện thi đầy đủ (GitHub Pages + Firebase)

Bản này để **cả nhóm cùng vào thi chung mà không cần giữ máy chủ chạy**:
trang web để trên GitHub Pages, đăng nhập và lịch sử thi lưu trên Firebase
của Google (gói miễn phí Spark, không cần thẻ, không hết hạn, không bị
"ngủ" như Render miễn phí). Mỗi người đăng nhập bằng tài khoản riêng, làm
đủ 11 đề Toán PimaX (40 câu / 60 phút mỗi đề), 20 đề Đọc hiểu (20 câu /
30 phút mỗi đề), 21 đề Khoa học (40 câu / 60 phút mỗi đề), hoặc đề thi
ngẫu nhiên 100 câu / 150 phút (1 đề Toán + 1 đề Đọc hiểu + 1 đề Khoa học).
Lịch sử thi (điểm từng phần, tổng, tên đề, tổ hợp đề ngẫu nhiên, đáp án đã
chọn) được lưu trên Firestore gắn với tài khoản — đăng nhập lại trên máy
tính hay điện thoại đều thấy đủ lịch sử và xem lại chi tiết được.

> ⚠️ **Chưa đưa lên GitHub vội.** Gói này chỉ chuẩn bị sẵn trong máy.
> Chỉ đưa lên GitHub khi người dùng nói đưa lên.

## Trong gói có gì?

| File | Để làm gì |
|---|---|
| `index.html` | Trang thi đầy đủ (bản HTML một file: 11 đề Toán + 20 đề Đọc hiểu + 21 đề Khoa học, đề ngẫu nhiên 100 câu, font chữ tiếng Việt nhúng sẵn, 501 ảnh Khoa học nhúng sẵn) + màn đăng nhập Firebase và đoạn đồng bộ lịch sử. Chấm điểm chạy trong trang bằng đúng bộ chấm IRT đã nhúng sẵn (giống hệt bản HTML offline nên điểm không đổi); Firebase chỉ lưu lịch sử, không chấm lại. |
| `firebase-config.js` | Cấu hình Firebase của riêng bạn (apiKey, authDomain, projectId...). **Chưa có giá trị thật** — bạn điền vào theo bước 4 bên dưới. Không có cấu hình đúng thì trang hiện hướng dẫn cấu hình thay vì cho đăng nhập. |
| `firestore.rules` | Luật bảo mật Firestore: mỗi tài khoản chỉ đọc/ghi được lịch sử của chính mình, mọi chỗ khác đều bị chặn. |
| `firebase.json` | Khai báo cho lệnh `firebase deploy --only firestore:rules` (đưa luật lên Firestore). |
| `README.md` | File này: hướng dẫn từng bước. |
| `TEST_REPORT.md` | Báo cáo kiểm thử của gói. |

## Đề thi gồm những gì?

- **Toán PimaX — 11 đề, 440 câu** (40 câu / 60 phút mỗi đề), đã có đáp án 436/440 (4 câu đề in lỗi chưa có đáp án: WTT11 câu 27, WTT21 câu 34, WTT41 câu 30, SPRT11 câu 5) và lời giải chi tiết từng câu.
- **Đọc hiểu — 20 đề, 400 câu** (20 câu / 30 phút mỗi đề), đã có đáp án 399/400 (chỉ DH18 câu 6 chưa có đáp án).
- **Khoa học — 21 đề KH10–KH30, 840 câu** (40 câu / 60 phút mỗi đề), đã có đáp án 840/840.
- **Đề thi ngẫu nhiên** — 100 câu / 150 phút (1 đề Toán + 1 đề Đọc hiểu + 1 đề Khoa học), không bốc trùng tổ hợp đã thi, tên đề ẩn trong lúc thi và hiện sau khi nộp.
- Điểm IRT từng phần (Toán /40, Đọc hiểu /20, Khoa học /40) và tổng /100 là **điểm mô phỏng IRT, không phải điểm chính thức của TSA**.

## Bước 1 — Tạo dự án Firebase

Cần một tài khoản Google (tài khoản Gmail là được).

1. Mở [console.firebase.google.com](https://console.firebase.google.com).
2. Bấm **Add project** (Thêm dự án).
3. Đặt tên dự án, ví dụ `tsa-luyen-thi` → bấm **Continue**.
4. Mục Google Analytics: cứ để mặc định (bật hay tắt đều được) → bấm **Create project**.
5. Chờ tạo xong rồi bấm **Continue** để vào trang dự án.

## Bước 2 — Bật đăng nhập bằng Email/Mật khẩu

1. Trong menu bên trái của dự án Firebase, bấm **Build → Authentication**.
2. Bấm **Get started** (nếu mới dùng lần đầu).
3. Sang tab **Sign-in method** → bấm **Email/Password** → gạt **Enable** lên
   → bấm **Save**.
4. (Không cần bật thêm cách đăng nhập nào khác.)

## Bước 3 — Tạo Firestore Database và đưa luật bảo mật lên

1. Trong menu bên trái, bấm **Build → Firestore Database**.
2. Bấm **Create database**.
3. Chọn **Start in production mode** (bắt đầu ở chế độ sản xuất) → **Next**.
4. Chọn vị trí (location) gần nhất, ví dụ `asia-southeast1 (Singapore)`
   → bấm **Enable**. (Vị trí đã chọn thì không đổi được, nhưng với bản này
   chọn chỗ nào cũng chạy như nhau.)
5. Đưa luật bảo mật lên (chọn 1 trong 2 cách):
   - **Cách nhanh (dán trong trình duyệt):** sang tab **Rules** của Firestore
     Database → xoá hết nội dung cũ → dán toàn bộ nội dung file
     `firestore.rules` trong gói này vào → bấm **Publish**.
   - **Cách dùng lệnh (nếu đã cài Firebase CLI):** trong thư mục này chạy
     `firebase login` rồi `firebase deploy --only firestore:rules`.
6. Luật này nghĩa là: mỗi tài khoản chỉ đọc/ghi được lịch sử của chính mình
   ở `users/{uid}/history/...`; mọi chỗ khác trong Firestore đều bị chặn.

## Bước 4 — Lấy cấu hình web app và dán vào `firebase-config.js`

1. Trong dự án Firebase, bấm biểu tượng bánh răng **⚙️ → Project settings**.
2. Kéo xuống mục **Your apps** → bấm nút **Web** (biểu tượng `</>`).
3. Đặt nickname cho app, ví dụ `tsa-web` → bấm **Register app**.
   (Không cần tích chọn Firebase Hosting ở bước này.)
4. Firebase hiện một đoạn code có `firebaseConfig` với các giá trị
   `apiKey`, `authDomain`, `projectId`, `storageBucket`,
   `messagingSenderId`, `appId`. Copy từng giá trị.
5. Mở file **`firebase-config.js`** trong gói này, thay từng chữ
   `DÁN_..._VÀO_ĐÂY` bằng đúng giá trị vừa copy, giữ nguyên dấu ngoặc kép.
   Ví dụ sau khi điền: `apiKey: "AIzaSyA..."`.
6. Lưu file. Từ lúc này trang chạy được ngay, không cần sửa code nào khác.

> Các giá trị trong `firebase-config.js` là khoá công khai của web app
> (không phải mật khẩu). Ai cũng có thể thấy chúng trong trang web, và
> Firebase bảo vệ dữ liệu bằng luật `firestore.rules` ở bước 3, không
> phải bằng cách giấu các giá trị này. Nhưng cũng đừng đăng chúng lên
> chỗ công khai không cần thiết.

## Bước 5 — Cho phép tên miền GitHub Pages đăng nhập

Firebase chỉ cho đăng nhập từ các tên miền được phép:

1. Trong dự án Firebase, vào **Authentication → Settings → Authorized domains**.
2. Bấm **Add domain** → nhập `nambut.github.io` → bấm **Add**.
3. `localhost` đã có sẵn trong danh sách, nên chạy thử trên máy vẫn được.

(Nếu sau này dùng tên miền riêng khác thì thêm tên miền đó vào đây.)

## Bước 6 — Chạy thử trên máy của bạn (trước khi đưa lên mạng)

Trang này dùng thư viện Firebase từ mạng nên cần mở qua máy chủ local
(không mở thẳng bằng cách nhấn đúp file, trình duyệt có thể chặn):

**Cách 1 — Python (nếu máy đã cài Python):**

```bash
cd tsa-firebase
python -m http.server 8000
```

Rồi mở trình duyệt vào **http://localhost:8000**.

**Cách 2 — Node (nếu máy đã cài Node.js):**

```bash
cd tsa-firebase
npx serve .
```

Rồi mở địa chỉ nó hiện ra (thường là http://localhost:3000).

Thử: đăng nhập bằng email/mật khẩu do chủ web cấp (xem mục “Cấp tài
khoản” bên dưới) → vào trang thi → làm thử 1 đề rồi bấm **Nộp bài** →
vào **Lịch sử làm bài** kiểm tra có mục vừa thi và bấm **“Xem lại chi
tiết”** được. Đăng xuất rồi đăng nhập lại (hoặc mở bằng trình duyệt khác)
vẫn thấy đủ lịch sử.

Nếu mở trang mà thấy dòng **“Chưa cấu hình Firebase”** thì quay lại
bước 4 kiểm tra `firebase-config.js` đã điền đủ 6 giá trị chưa.

## Bước 7 — Đưa lên GitHub Pages (CHỈ LÀM KHI NGƯỜI DÙNG NÓI ĐƯA LÊN)

> ⚠️ **Đừng làm bước này vội.** Người dùng đã dặn chờ nói mới đưa lên.

1. Đẩy toàn bộ thư mục này lên repo `nambut/thithutsa` (nhánh `main`):
   đưa cả `index.html`, `firebase-config.js`, `firestore.rules`,
   `firebase.json`, `README.md` lên cùng một thư mục gốc của repo.
2. Trên GitHub, vào repo → **Settings → Pages** → mục **Build and
   deployment** → **Source: Deploy from a branch** → **Branch: main**,
   **Folder: / (root)** → **Save**.
3. Chờ vài phút, GitHub cấp link dạng
   `https://nambut.github.io/thithutsa/` — đó là link để gửi cho cả nhóm.
4. Kiểm tra bước 5 đã thêm `nambut.github.io` vào Authorized domains chưa
   (chưa thêm thì đăng nhập sẽ báo lỗi).
5. Gửi link cho cả nhóm kèm hướng dẫn ngắn: mở link → đăng nhập bằng
   email/mật khẩu do chủ web cấp → chọn đề làm bài → nộp bài → xem lịch sử.

Muốn cập nhật đề thì xuất lại file `index.html` mới từ web rồi thay file
`index.html` này, đẩy lên GitHub lại. Lịch sử đã lưu trên Firestore không
bị ảnh hưởng.

## Cấp tài khoản (chủ web làm — trang không có đăng ký)

Trang này **không có nút đăng ký**: ai không có tài khoản thì không vào
được web. Tài khoản phải do chủ web tạo sẵn trong Firebase console:

1. Vào [console.firebase.google.com](https://console.firebase.google.com)
   → dự án `nambut` → **Authentication → Users**.
2. Bấm **Add user** → nhập email và mật khẩu (từ 6 ký tự) → **Add user**.
3. Đưa email + mật khẩu đó cho người dùng. Người dùng chỉ việc mở trang
   và đăng nhập bằng đúng email/mật khẩu được cấp.
4. Muốn thu hồi quyền của ai thì vào cùng chỗ đó bấm **Delete** (hoặc
   **Disable**) tài khoản đó; lịch sử thi cũ của tài khoản vẫn còn trên
   Firestore theo uid cũ.

## Lịch sử thi lưu như thế nào?

- Sau mỗi lần nộp bài, trang thi lưu mục lịch sử vào máy của bạn
  (localStorage) **và** đẩy lên Firestore gắn với tài khoản.
- **Lần đăng nhập đầu tiên:** lịch sử bạn đã thi sẵn trong trình duyệt
  này (nếu có) được đẩy lên tài khoản để không mất. Đẩy lần 2 không tạo
  trùng (mỗi mục có mã xác định từ mã đề + giờ nộp + tổng điểm).
- Đăng nhập lại trên máy tính hay điện thoại: Firestore trả lại toàn bộ
  lịch sử của tài khoản, trang thi hiện đúng lịch sử đó, bấm **“Xem lại
  chi tiết”** trong lịch sử sẽ mở lại từng câu hỏi, đáp án đã chọn, đáp
  án đúng và lời giải Toán (nếu có).
- Đăng nhập bằng tài khoản khác trên cùng máy: màn lịch sử được thay bằng
  lịch sử của tài khoản mới, không trộn 2 tài khoản vào nhau.
- Mục lịch sử cũ nộp bằng bản HTML offline trước đây (không lưu đáp án)
  vẫn hiện trong lịch sử nhưng không có nút “Xem lại chi tiết” — đó là
  đúng thiết kế, chỉ các lần thi mới mới có nút.

## Câu hỏi thường gặp

**Mỗi người có thấy điểm của nhau không?** Không — luật Firestore chỉ
cho mỗi tài khoản đọc lịch sử của chính mình. (Bản này không có bảng
điểm admin như bản máy chủ Node; nếu cần xem điểm cả nhóm thì admin mở
từng tài khoản hoặc xem trong Firebase console.)

**Dùng Firebase miễn phí có giới hạn gì?** Gói Spark miễn phí: Auth
email/mật khẩu 50.000 người dùng hoạt động/tháng; Firestore 1 GiB dữ
liệu, 50.000 lượt đọc + 20.000 lượt ghi mỗi ngày. Với nhóm học thì đủ
dùng. Lịch sử không bị mất khi deploy lại hay khi lâu không ai vào.

**Tôi đã thi bằng bản HTML offline trước đây, lịch sử đó có mất không?**
Không — lần đầu bạn đăng nhập vào bản Firebase này trên chính trình
duyệt đã thi đó, lịch sử cũ trong máy sẽ được đẩy lên tài khoản của bạn.
(Nếu bạn thi offline trên một máy khác rồi mới đăng nhập ở đây thì lịch
sử đó vẫn nằm ở máy cũ.)

**Tôi chưa có tài khoản thì sao?** Trang không có đăng ký — bạn không tự
tạo tài khoản được. Liên hệ chủ web để được cấp tài khoản: chủ web tạo
trong Firebase console (Authentication → Users → Add user) rồi đưa
email + mật khẩu cho bạn.

**Quên mật khẩu thì sao?** Bản này chưa có nút quên mật khẩu. Admin có
thể đặt lại mật khẩu cho tài khoản trong Firebase console:
Authentication → Users → bấm vào tài khoản → đổi mật khẩu; hoặc xoá
tài khoản rồi tạo lại tài khoản mới cho người đó (lịch sử cũ của tài
khoản đó vẫn còn trên Firestore theo uid cũ).

**Bản HTML một file offline thì sao?** File `giao-dien-thi-tsa-day-du-anh.html`
vẫn dùng như trước, không đăng nhập, lịch sử chỉ lưu trong máy của bạn.
Bản Firebase này là thêm, không thay thế bản offline.

**Muốn thêm câu / đổi đề thì sao?** Đề thi nằm trong `index.html` (bản
HTML một file đã xuất). Muốn cập nhật đề thì xuất lại file HTML một file
mới từ web rồi thay file `index.html` này, đẩy lên GitHub lại. Lịch sử
đã lưu trên Firestore không bị ảnh hưởng.
