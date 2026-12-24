# 🏮 Vườn Hán Ngữ (汉语乐园): cổng trò chơi học tiếng Trung

Gồm 2 phần:

1. **Trang web tổng (cổng)**: giáo viên đăng nhập, tạo tài khoản học viên, giao trò chơi và độ khó cho từng học viên hoặc cả lớp, xem tiến độ, xếp hạng, xuất Excel, sao lưu và chuyển máy chủ.
2. **Trò chơi đầu tiên: “Tết Việt – Hành trình Hán ngữ (Bài 14–15)”**: học viên tạo nhân vật (chọn được đồ hoạ Chibi hoặc tranh Đông Hồ) rồi vượt 10 ải Tết cổ truyền.

---

## 1. Chạy thử trên máy tính của bạn (miễn phí)

1. Cài **Node.js** bản LTS (20 trở lên) tại https://nodejs.org (bấm nút tải về, cài như phần mềm thường).
2. Giải nén file `vuon-han-ngu.zip` ra một thư mục, ví dụ `D:\VuonHanNgu`.
3. Mở cửa sổ lệnh ngay trong thư mục đó:
   - Windows: mở thư mục, bấm vào thanh địa chỉ, gõ `cmd` rồi Enter.
   - Mac: chuột phải vào thư mục, chọn “New Terminal at Folder”.
4. Gõ lệnh sau rồi Enter:
   ```
   node server.js
   ```
5. Mở trình duyệt Chrome hoặc Edge, vào **http://localhost:3000**.
   Lần đầu sẽ hiện trang **“Tạo tài khoản giáo viên”**. Đây là tài khoản chủ server của bạn.
6. Dữ liệu (tài khoản, điểm) nằm trong thư mục `data/` cạnh file `server.js`. Đừng xoá thư mục này.

Muốn tắt máy chủ: bấm `Ctrl + C` trong cửa sổ lệnh.

### Cho học sinh vào chơi khi chạy trên máy bạn

- **Cùng mạng Wi-Fi (trong lớp):** xem địa chỉ IP máy bạn (Windows: gõ `ipconfig`, xem dòng IPv4, ví dụ `192.168.1.15`). Học sinh vào `http://192.168.1.15:3000`.
- **Học sinh ở nhà (có link internet), dùng Cloudflare Tunnel miễn phí:**
  1. Tải `cloudflared` tại https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/
  2. Trong khi `node server.js` đang chạy, mở một cửa sổ lệnh khác và gõ:
     ```
     cloudflared tunnel --url http://localhost:3000
     ```
  3. Màn hình sẽ hiện một link dạng `https://xxxx-xxxx.trycloudflare.com`. Gửi link này cho học sinh.
  - Lưu ý: link **đổi mỗi lần chạy lại**, và học sinh chỉ vào được khi máy bạn đang bật cả 2 cửa sổ lệnh.

---

## 2. Đưa lên mạng miễn phí: Render + Neon

Render miễn phí **tự xoá ổ đĩa mỗi khi máy chủ khởi động lại** (máy chủ miễn phí sẽ ngủ sau khoảng 15 phút không ai dùng). Vì vậy bản này lưu dữ liệu vào một cơ sở dữ liệu PostgreSQL miễn phí ở **Neon**. Có biến `DATABASE_URL` là trang web tự lưu vào đó, không mất tài khoản và điểm.

### Bước A: Tạo cơ sở dữ liệu ở Neon
1. Đăng ký tại https://neon.com (không cần thẻ).
2. Tạo Project mới, chọn khu vực **Singapore** (gần Việt Nam nhất).
3. Bấm **Connect**, sao chép chuỗi kết nối dạng `postgresql://...neon.tech/neondb?sslmode=require`. Giữ bí mật chuỗi này.

### Bước B: Đưa mã nguồn lên GitHub
1. Tạo tài khoản https://github.com, tạo một repository **Private** mới (ví dụ `vuon-han-ngu`).
2. Bấm “uploading an existing file”, kéo thả **toàn bộ nội dung** đã giải nén (trừ thư mục `data/`) rồi bấm Commit.
   (Nếu muốn, mình có thể tạo sẵn repository này cho bạn khi bạn kết nối GitHub.)

### Bước C: Tạo máy chủ ở Render
1. Đăng ký https://render.com bằng tài khoản GitHub.
2. **New → Web Service**, chọn repository vừa tạo.
3. Điền:
   - Runtime: **Node**
   - Build Command: `npm install`
   - Start Command: `node server.js`
   - Instance Type: **Free**
   - Region: **Singapore**
4. Mục **Environment Variables**, thêm: `DATABASE_URL` = chuỗi kết nối Neon ở bước A.
5. Bấm **Deploy**. Vài phút sau bạn có link dạng `https://vuon-han-ngu.onrender.com`. Mở link, tạo tài khoản giáo viên, rồi gửi link cho học sinh.

Lưu ý bản miễn phí: lần đầu vào sau khi máy chủ ngủ sẽ mất khoảng **30–60 giây** để “thức dậy”. Nên mở trang trước giờ học vài phút.

---

## 3. Chuyển sang Railway sau này (ổn định, khoảng 5 USD/tháng)

Cùng một mã nguồn, không phải sửa gì:
1. Vào trang Quản trị → **💾 Sao lưu** → **Tải file sao lưu** ở máy chủ cũ.
2. Ở https://railway.com: **New Project → Deploy from GitHub repo** (chọn repo ở bước B). Thêm dịch vụ **PostgreSQL** trong project, rồi ở Web Service thêm biến `DATABASE_URL` = `${{Postgres.DATABASE_URL}}`. Có thể giữ nguyên `DATABASE_URL` của Neon cũng được: khi đó không cần bước 4.
3. Bấm **Generate Domain** để có link.
4. Mở link mới, tạo một tài khoản giáo viên tạm, vào **💾 Sao lưu → Khôi phục**, chọn file sao lưu. Toàn bộ tài khoản, điểm, tiến độ được chuyển sang. Đăng nhập lại bằng tài khoản giáo viên cũ.

Cách này dùng được để chuyển giữa mọi nơi: máy tính ↔ Render ↔ Railway.

---

## 4. Dùng trang quản trị

Đăng nhập bằng tài khoản giáo viên → nút **⚙️ Quản trị** (hoặc vào `/admin`).

| Tab | Việc làm được |
|---|---|
| 🏫 Lớp học | Chọn lớp ở cột trái. Bên phải: **tick các trò chơi lớp được học** (tick được nhiều trò chơi) và chọn độ khó cho từng trò chơi; học viên mới vào lớp tự được học các trò chơi đã tick. Thêm/bỏ học viên, tạo tài khoản mới thẳng vào lớp, xem tiến độ từng em; tạo/đổi tên/xoá lớp |
| 👩‍🎓 Học viên | Thêm từng người, **thêm hàng loạt** (dán danh sách từ Excel: `Họ tên; tên đăng nhập; lớp; mật khẩu`, có thể bỏ trống để tự tạo), tải danh sách mật khẩu, sửa lớp, **đặt lại mật khẩu**, khoá/xoá tài khoản, giao trò chơi và độ khó riêng cho từng người, xoá tiến độ |
| 📈 Tiến độ | Bảng 10 ải của từng học viên (đã qua, mấy sao, đã thử bao nhiêu lần), **xuất Excel** |
| 🏆 Xếp hạng | Bảng xếp hạng theo trò chơi và theo lớp |
| 🎮 Trò chơi | Bật/tắt trò chơi, mở cho tất cả hay chỉ người được giao, độ khó mặc định |
| 💾 Sao lưu | Tải file sao lưu / khôi phục |

**Độ khó**
- **Dễ**: 5 mạng, luôn hiện pinyin và nghĩa tiếng Việt, không giới hạn thời gian, điểm ×1.
- **Vừa**: 3 mạng, bấm mới hiện pinyin/nghĩa, điểm ×1.5.
- **Khó**: 2 mạng, ẩn pinyin, lệnh hành động chỉ nghe không thấy chữ, mỗi câu 30 giây, điểm ×2.
- **Học viên tự chọn**: học viên tự chọn một trong ba mức trên bản đồ.

Học viên chỉ thấy bảng xếp hạng **trong lớp của mình**. Giáo viên thấy tất cả.

---

## 5. Nội dung trò chơi “Tết Việt” (Bài 14–15)

Mỗi ải có 3 phần: **Hội thoại** (nghe từng câu hoặc cả đoạn, bật/tắt pinyin và tiếng Việt) → **Học từ và ngữ pháp** (thẻ từ bấm để nghe, giải thích ngữ pháp, câu ví dụ) → **Thử thách** khoảng 13–14 câu, mỗi ải có đủ các dạng:
🎬 hành động trong khung cảnh (nghe lệnh, bấm đúng đồ vật để nhân vật đi tới làm) · ✏️ điền chỗ trống · 🧩 sắp xếp câu · 💬 đối đáp · 🔗 nối từ · 👂 nghe chọn chữ · 📖 hiểu nghĩa · 🎵 thanh điệu · ⌨️ gõ pinyin · 🖌️ nhận mặt chữ · 🎤 luyện nói (nhận dạng giọng nói).

| Ải | Hoạt cảnh | Trọng tâm |
|---|---|---|
| 1 | Chuyến tàu về quê (20 tháng Chạp) | 火车 上 开 中午 · 有些/有的…… · V了 / 没V |
| 2 | Ra sân bay đón anh trai | 飞机 机场 接 小时 · 要+thời lượng · 早不早 · 那 |
| 3 | Dọn dẹp nhà cửa | 都 · 他们/她们/它们 · V了 |
| 4 | Tiễn ông Công ông Táo | 听/听见 · 不要+V · 说话 |
| 5 | Đi chợ Tết | 哪个 爱 几 · ……，也/还…… |
| 6 | Gói bánh chưng | V了+số lượng · 还没 · 要+几个小时 · 时间 |
| 7 | Xin chữ ông đồ | 写 字 汉字 汉语 哪些 · 会+V |
| 8 | Trang trí nhà đón xuân | 有的…有的… · 还 · 它们 · 哪个 |
| 9 | Đêm giao thừa | 上小学/中学 · 住在 · 时间/时候 · 家人 |
| 10 | Mùng Một chúc Tết, nhận lì xì (tổng ôn) | Toàn bộ Bài 14 & 15 |

Điểm: mỗi câu đúng 100 × hệ số độ khó, cộng thưởng chuỗi đúng liên tiếp, thưởng thời gian (mức Khó), thưởng mạng còn lại. Sao: 3 sao khi không sai câu nào, 2 sao khi sai tối đa 2 câu. Hết mạng thì phải chơi lại ải. Chỉ lưu **điểm cao nhất** của mỗi ải.

**Âm thanh:** phát âm dùng giọng đọc có sẵn của trình duyệt. Nên dùng **Chrome hoặc Edge** (có giọng tiếng Trung chuẩn). Luyện nói cần cho phép micro; nếu máy không có micro, học viên vẫn tự đọc và nhận nửa điểm. Nhạc nền ngũ cung bật/tắt ở bản đồ.

---

## 5b. Nội dung trò chơi “Một tuần ở Bắc Kinh” (HSK2 Bài 11–13)

Học sinh vào vai du học sinh Việt Nam ở Bắc Kinh mùa đông (dành cho lớp 8–12). Mỗi ải là một kiểu chơi khác nhau:

| Ải | Bài | Kiểu chơi |
|---|---|---|
| 1 | 11 | Nối cặp từ vựng (nối hai ô giống nhau) |
| 2 | 11 | Nhập vai: đau đầu ở ký túc xá, cô Vương chở đến bệnh viện khám |
| 3 | 11 | Hiệu thuốc: đọc hướng dẫn, mua thuốc |
| 4 | 11 | “Ai đang làm gì?” ở căng tin (着) |
| 5 | 12 | Ném bóng tuyết trúng từ đúng |
| 6 | 12 | Bản tin thời tiết |
| 7 | 12 | Tàu điện ngầm: xuống đúng ga, tìm đúng tòa nhà (楼) |
| 8 | 12 | Đường đua so sánh (比, 没有…那么) |
| 9 | 13 | Lật thẻ trí nhớ |
| 10 | 13 | Tiệm hoa: chọn hoa, trả giá, trả tiền |
| 11 | 13 | Truy tìm đồ trong lớp (上面 / 里面, 洗手间) |
| 12 | 13 | Viết thiệp năm mới (希望, 新年快乐) |
| 13 | 11–13 | Ải trùm: trả lời nhanh trộn cả 3 bài, có bảng xếp hạng |

**Đáp án chỉ hiện chữ Hán** ở mọi độ khó (kể cả Dễ); pinyin và nghĩa chỉ có ở phần câu hỏi, và ở phần giải thích sau khi chọn sai. Riêng ải 1 và ải 9 là ghép đôi nên một nửa số thẻ vẫn là nghĩa/pinyin/tranh.

**Âm thanh:** game này đọc bằng file thu sẵn trong `games/hsk2-bac-kinh-11-13/voice/`, không cần giọng đọc của máy (nguồn và giấy phép: `voice/NGUON.md`). Từ hoặc câu mới thêm mà chưa có file thì dùng giọng của trình duyệt.

Nhớ vào trang quản trị để **cấp quyền chơi trò mới** cho học sinh (giống trò Tết).

## 5c. Trò chơi “Lộ trình Bắc Kinh” (bản điện thoại, HSK2 Bài 11–13)

Bản gọn cho học sinh chơi trên điện thoại: màn hình dọc, chỉ cần chạm (không kéo thả), mỗi chặng 2–3 phút. Học sinh chọn nhanh 1 trong 6 nhân vật vẽ sẵn rồi đi theo lộ trình 13 chặng, chặng sau mở khi qua chặng trước:

| Chặng | Bài | Kiểu chơi |
|---|---|---|
| 1, 5, 9 | 11, 12, 13 | Từ mới: nhìn chữ chọn nghĩa, đọc nghĩa chọn chữ, nghe chọn chữ, nhìn tranh chọn từ |
| 2, 6, 10 | 11, 12, 13 | Ném bóng tuyết: bóng mang chữ Hán rơi xuống, chạm đúng chữ có nghĩa đề bài |
| 3, 7, 11 | 11, 12, 13 | Ngữ pháp: điền từ vào câu, chạm từng ô để xếp câu |
| 4, 8, 12 | 11, 12, 13 | Tàu điện ngầm: 8 ga, mỗi ga 1 câu có đồng hồ đếm ngược |
| 13 | 11–13 | Giờ cao điểm: 12 ga trộn cả 3 bài, nhanh hơn, có bảng xếp hạng |

Độ khó: Dễ (5 tim, hiện pinyin), Vừa (3 tim, chạm để xem pinyin), Khó (3 tim, bóng rơi nhanh hơn, ít thời gian hơn). Học sinh có thể bật/tắt pinyin trong ⚙️.

## 5d. Phần “Ôn bộ thủ” 部首 (có trong cả 3 trò chơi)

- Mở bằng nút **🀄 Ôn bộ thủ** trên bản đồ (game Tết, game Bắc Kinh) hoặc nút 🀄 trên thanh trên cùng / thẻ cuối lộ trình (game Lộ trình).
- **Dễ · Bài bộ thủ:** nhìn chữ, chọn lá bài bộ thủ đúng (lá bài có tên Hán Việt và nghĩa bộ thủ); xen kẽ câu ngược lại: cho bộ thủ, chọn chữ có bộ thủ đó.
- **Khó · Ghép chữ thành từ:** từ bị thiếu một chữ, học sinh chọn bộ thủ + phần còn lại để ghép đúng chữ đó (lá bài không ghi tên bộ thủ).
- Mỗi ván 10 lượt, 3 tim; sai lần đầu mất 1 tim và được thử lại, sai lần hai thì hiện đáp án và giải thích. Có “Bảng bộ thủ” để xem lại.
- Chữ dùng: game Tết 30 chữ (Bài 14–15 + từ Tết), hai game Bắc Kinh 39 chữ (Bài 11–13 + từ phụ trợ). Dữ liệu ở `public/shared/bo-thu.js` (SETS), thêm game mới chỉ cần thêm một bộ chữ.
- Điểm cao nhất của phần này lưu trên máy học sinh, không tính vào bảng xếp hạng.

## 6. Thêm trò chơi mới sau này

**Cách đơn giản nhất:** nhắn Claude trong dự án này (ví dụ: “làm thêm game cho Bài 16–17, chủ đề Trung thu”) kèm file bài giảng. Claude sẽ làm game và đưa thẳng lên GitHub; Render tự cập nhật sau vài phút. Game mới tự hiện trong trang quản trị, bạn chỉ cần vào **🏫 Lớp học**, chọn lớp và tick vào trò chơi đó. Tài khoản, lớp và điểm cũ giữ nguyên.

**Tự làm (cho người biết lập trình):**

Mỗi trò chơi là một thư mục trong `games/`, ví dụ `games/bai-16-17/`, có:
- `manifest.json`: tên, mô tả, số ải… (xem mẫu ở `games/tet-hsk-14-15/manifest.json`)
- `index.html`: trang trò chơi

Trò chơi gọi các API sau (đã có sẵn, tự kiểm tra quyền):
- `GET /api/games/<id>/state`: độ khó, nhân vật, tiến độ
- `PUT /api/games/<id>/avatar`: lưu nhân vật
- `POST /api/games/<id>/result` với `{ level, score, passed, stars, correct, total, mistakes, seconds }`: lưu điểm
- `GET /api/leaderboard?game=<id>`: bảng xếp hạng

Chép thư mục vào `games/`, khởi động lại máy chủ (hoặc đẩy lên GitHub để Render tự cập nhật). Trò chơi tự hiện ra trong trang quản trị.

---

## 7. Cấu trúc thư mục

```
server.js            máy chủ (không cần cài thêm gì khi chạy trên máy)
package.json         dùng khi đưa lên Render/Railway
public/              trang đăng nhập, sảnh học viên, trang quản trị
public/shared/       bộ vẽ nhân vật (dùng chung cho mọi trò chơi)
games/tet-hsk-14-15/ trò chơi Tết Việt (data.js = nội dung bài học, sửa được)
data/                dữ liệu khi chạy trên máy (tự tạo)
```

Muốn sửa nội dung câu hỏi: mở `games/tet-hsk-14-15/data.js` bằng Notepad hoặc VS Code. Mỗi ải có `vocab` (từ mới), `grammar`, `dialogue`, `tasks` (câu hỏi).

## Quên mật khẩu giáo viên

1. Vào Render → dịch vụ của bạn → **Environment** → **Add Environment Variable**.
2. Key: `DAT_LAI_MAT_KHAU`, Value: mật khẩu mới (ít nhất 6 ký tự) → **Save Changes**. Render tự khởi động lại trong vài phút.
3. Đăng nhập trang web bằng tên đăng nhập giáo viên và mật khẩu mới. Nếu quên cả tên đăng nhập, xem mục **Logs** trên Render, dòng “Đã đặt lại mật khẩu cho tài khoản giáo viên: …”.
4. Đăng nhập xong, quay lại **Environment**, **xoá biến `DAT_LAI_MAT_KHAU`** rồi Save (nếu không, mỗi lần máy chủ khởi động lại mật khẩu sẽ bị đặt lại).

Nếu chạy trên máy tính: tắt máy chủ, chạy `set DAT_LAI_MAT_KHAU=matkhaumoi` (Windows) rồi `npm start`.
