# Thứ tự dựng lại frontend

Mục tiêu: hiểu dữ liệu đi từ PHP qua React như thế nào, rồi tự viết lại phần lõi theo từng bước.
Thực hành trong bản sao riêng, giữ bản nộp trên main. Nhánh study-notes chỉ thêm comment và tài liệu.

## Chuẩn bị

- Backend phải hoạt động trước. Đọc file THU-TU-DUNG-LAI.md ở repo gym-api nếu chưa hiểu API/session.
- Tại repo frontend, chạy `npm ci` khi cần cài đúng lockfile, rồi `npm run dev`.
- Mở địa chỉ Vite in ra, thường là `http://127.0.0.1:5173`.
- Trong DevTools, mở Network → Fetch/XHR, xem Request Payload, Response, Status và Cookies.
- Vite proxy `/gym-api` tới Apache. Giữ một origin khi thử: cookie ở localhost không tự thành cookie của 127.0.0.1.
- Chú thích `GHI CHÚ HỌC TẬP` bổ sung giải thích cho code hiện tại; không phải danh sách việc chưa làm.

## 1. src/api.js: gọi PHP trước khi viết các trang dữ liệu

Viết đường dẫn `/gym-api/`, credentials same-origin, gửi JSON, đọc JSON và chuyển HTTP lỗi thành Error có status.
Phân biệt lỗi mạng với HTTP 401/403/409/500: fetch không tự reject chỉ vì status là lỗi.

**Tự kiểm tra:** trong Console của trang đang chạy bằng Vite:

```js
const { apiFetch } = await import('/src/api.js')
await apiFetch('public/plans.php')
```

Kỳ vọng mảng gói có id, tier, durationMonths, price và canBookClasses; SQL mẫu có 6 gói.
Khi chưa login, `apiFetch('member/my-bookings.php')` phải reject Error có status=401,
message `Please log in to continue.`. Trong Network, Response vẫn là JSON `{ "message": "..." }`.

## 2. AuthContext / AuthProvider → RequireAuth

AuthProvider ở main.jsx giữ user/loading/error và gọi auth/me.php khi được mount.
File guard thực tế là `src/components/RequireAuth/RequireAuth.jsx`, không phải file trực tiếp dưới components.

- Vào `/my-bookings` khi chưa login: GET `/gym-api/auth/me.php` trả 200 `{"user":null}`,
  sau đó route chuyển về `/login` và lưu location ở state.from.
- Đăng nhập bằng tài khoản Member thực hành: POST `/gym-api/auth/login.php` trả
  `{ "user": { "id": 2, "name": "...", "email": "...", "role": "member" } }`; ID chỉ minh họa.
- Sau login, trang quay về đường đã yêu cầu nếu Login chấp nhận destination đó.
- F5 khi đã login: me.php trả user, Header giữ trạng thái đăng nhập. Không kết luận user là guest trong lúc loading.
- Tài khoản Member mở `/admin/members`: RequireAuth chuyển về `/`; gọi thẳng API admin vẫn phải bị PHP trả 403.
- Logout gọi PHP xong mới xóa user phía React. me.php sau đó phải trả `{"user":null}`.

Trong StrictMode khi dev, Effect có thể chạy setup/cleanup thêm một lượt; không suy ra mọi API đang lỗi vì thấy request bị hủy.
AuthProvider chỉ đọc lại role từ DB khi gọi me.php, không có cơ chế tự theo dõi mọi thay đổi role ở server.

## 3. Routes và layouts: ghép các trang đã có khung

Đọc main.jsx → App.jsx → PublicLayout/AdminLayout. Khi tự dựng, có thể dùng trang khung đơn giản trước
để kiểm tra Route/Outlet/guard, rồi mới điền nội dung ở bước sau.

| URL cần mở | Điều cần quan sát |
| --- | --- |
| `/`, `/membership`, `/classes`, `/classes/1`, `/contact` | Route công khai render trong PublicLayout |
| `/profile` | Cần đăng nhập; route không giới hạn riêng Member |
| `/my-membership`, `/my-bookings` | Cần role member |
| `/admin/classes?tab=list`, `?tab=schedule`, `?tab=bookings` | Cần role admin; từng tab quản lý lớp/lịch/booking |
| `/admin/members`, `/admin/trainers` | Khu quản trị với AdminLayout |

Route tự nó không có JSON; hãy xem request của Provider/hook khi trang đó tải dữ liệu.
Đổi trang bằng React Router, kiểm tra Back/Forward và state.from; URL lớp 1 chỉ có nội dung nếu ID đó tồn tại.

## 4. Pages và hook tải dữ liệu

Dựng các trang public từ dữ liệu đọc được trước, rồi mới thêm trang cá nhân/quản trị.
Tách phần hiển thị theo component hiện có; không gom lại toàn bộ vào App.jsx.

| Nơi kiểm tra | Request / kết quả mong đợi |
| --- | --- |
| Home/Membership | GET public/plans.php → mảng gói; đổi quý/năm hiển thị đúng dữ liệu |
| Classes | GET public/classes.php và public/trainers.php → mảng lớp/HLV |
| Lịch tháng | GET public/sessions.php?month=2026-12 → mảng buổi; đổi tháng xem query trong Network đổi |
| My Membership | GET member/my-membership.php → `{ "current": {...}, "history": [...] }`; current có thể null |
| My Bookings | GET member/my-bookings.php → `{ "upcoming": [...], "history": [...], "cancelHours": 2 }` của chính user |

Đọc useMemberRequest khi thêm trang bảo vệ: path/userId/revision/keepPreviousData làm Effect chạy lại.
Cleanup bằng AbortController và kiểm tra signal giúp bỏ phản hồi cũ; reload tăng revision dù URL không đổi.
Hook đọc user.id ngay, nên chỉ gọi khi trang đã có user; guard phía ngoài không thay thế kiểm tra quyền PHP.

**Phần lịch:** đọc getSessionLayout trong src/utils/schedulePeriods.js theo hai pha:
nhóm các buổi chồng giờ, rồi dùng laneEnds cấp cột. Dữ liệu truyền vào phải đúng ngày/khung mà caller muốn hiển thị.
Tự vẽ tay trường hợp 07:00–09:00 chồng với 08:00–10:00, còn 10:00–12:00 bắt đầu nhóm mới.
Kiểm tra trên lịch: thẻ cùng thời gian nằm cạnh nhau và chiều cao phản ánh thời lượng; hàm này không gọi API.

**Phần tìm Member:** đăng nhập Admin, mở `/admin/members`, gõ nhanh vài ký tự tên/email.
search đổi theo ô nhập, query đổi sau 300 ms; GET `admin/members.php?q=...` trả mảng hội viên.
Cleanup xóa timer cũ nên khi gõ liên tục chưa đủ 300 ms, các từ khóa trung gian không tạo lượt tìm mới.
Với query giống số điện thoại, request dùng q rỗng, rồi frontend lọc phone trên danh sách trả về.
Đổi giữa hai chuỗi số có thể không tạo request mới vì serverQuery vẫn rỗng; đừng nhầm đó là debounce bị hỏng.

## 5. Booking: trạng thái hiển thị và thao tác ghi thật

Mở `/classes/<classId>?session=<sessionId>` bằng tài khoản Member có gói hợp lệ.
Chọn session thuộc lớp đó, còn trong tương lai và còn chỗ trong database thực hành.

1. MemberBookingAction gọi GET `member/booking-status.php?sessionId=...` qua useMemberRequest.
   Nếu có thể đặt, JSON có `booked: false`, `canBook: true`, `message: ""`; chưa tạo hàng booking.
2. Bấm Book class để mở xác nhận. Xác nhận mới gửi POST `member/book.php` với `{ "sessionId": 8 }`.
   ID 8 chỉ minh họa. Thành công trả 201 `{ "message": "Class booked successfully.", "bookingId": 123 }`.
3. React hiện thông báo/Booked mà không reload document. Trong Network phải thấy POST thật,
   không coi việc đổi state hoặc hiện chip là bằng chứng DB đã ghi thành công.
4. Khi đang gửi, submitting giữ các nút chờ và chặn xử lý lại; server vẫn tự kiểm tra capacity/UNIQUE.
5. Nếu phiên hết hạn: 401 làm hiện Login to book và giữ location. Lỗi khác hiện message và tải lại trạng thái,
   không tự gửi lại POST đặt lớp. GET trạng thái trước đó không giữ chỗ cho người dùng.
6. Vào My Bookings để hủy: POST member/cancel.php với sessionId. Nếu còn đủ thời gian và đúng chủ booking,
   kỳ vọng 200 `{ "message": "Booking cancelled successfully." }`; xem trạng thái đổi sau khi danh sách được tải lại.

**Kiểm tra cuối:** `npm run lint` phải 0 warning và `npm run build` phải thành công.
Sau đó tự kiểm tra trong trình duyệt: guest, member đủ quyền, member không có gói/Gold và admin.
Lint/build chỉ chứng minh những phần tương ứng, không thay thế việc quan sát request và dữ liệu DB.
Thử nghiệm ghi dữ liệu chỉ thực hiện trong bản sao/database thực hành và dọn đúng dữ liệu mình tạo.

## Bài tập cuối: tự viết lại member/cancel.php từ file rỗng

Ở backend thực hành, dùng member/book.php làm mẫu cấu trúc và tự viết cancel.php mà không xem lời giải cũ.
Giữ frontend My Bookings làm client kiểm tra: endpoint phải nhận POST sessionId, xác nhận role/chủ booking,
khóa session/booking trong transaction, dùng giờ DB để kiểm tra CANCEL_HOURS, UPDATE thay vì DELETE,
rollback khi lỗi và trả JSON đúng status. Đạt khi bạn tự giải thích được 401/403/404/409/200 trong Network
và chứng minh hàng booking vẫn còn, chỉ đổi sang cancelled sau khi hủy.
