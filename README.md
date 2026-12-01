# Gym Fitness

Website quản lý phòng tập và đặt lớp nhóm cho **T1 — Gym & Fitness Center Website**, môn Web Programming.
Frontend dùng React và Material UI; dữ liệu và nghiệp vụ được xử lý bởi PHP/PDO và MariaDB trên XAMPP.

**Sinh viên:** Nguyễn Tiến Đạt · **MSSV:** 2352240

## Chức năng

| Khu vực | Chức năng chính |
| --- | --- |
| Công khai | Giới thiệu ba cơ sở, quyền lợi hội viên, lớp tập, huấn luyện viên và lịch theo tháng |
| Tài khoản | Đăng ký, đăng nhập, đăng xuất, cập nhật hồ sơ và đổi mật khẩu |
| Hội viên | Xem gói đang có, lịch sử gói, đặt lớp, xem và hủy booking của mình |
| Admin | Quản lý lớp, huấn luyện viên, buổi tập, booking và gán gói cho hội viên |

Lịch công khai hiển thị mẫu tuần của tháng đã chọn. Người dùng chọn lớp và ngày cụ thể trước khi đặt.
Trên điện thoại, lịch chuyển thành danh sách theo ngày. Website dùng giao diện tối, font Montserrat và màu nhấn lime.

## Quy tắc nghiệp vụ

- Gold, Diamond và VIP có hai thời hạn: quý (3 tháng) và năm (12 tháng), tổng cộng sáu gói.
- Đăng ký tài khoản chưa cấp gói hội viên. Admin gán gói; dự án không có thanh toán trực tuyến.
- Chỉ hội viên có gói Diamond/VIP đang active và có hiệu lực vào ngày buổi tập mới được đặt lớp nhóm.
- Mỗi buổi dài hai giờ, bắt đầu vào giờ tròn và nằm trọn trong một khung: 07:00–12:00, 12:00–18:00 hoặc 18:00–22:00.
- Hội viên chỉ hủy booking của mình, trước giờ bắt đầu ít nhất hai giờ.
- Server kiểm tra buổi tập, quyền lợi, đặt trùng và sức chứa trong transaction. Sức chứa chỉ hiển thị cho Admin.
- Khi phòng tập hủy buổi, booking được giữ lại trong lịch sử.

## Công nghệ và môi trường

| Thành phần | Phiên bản / yêu cầu |
| --- | --- |
| Frontend | React 18, Material UI 5, React Router 6, Vite 4 |
| Node.js | 18 trở lên theo `package.json`; môi trường phát triển dùng Node 20 |
| Backend | PHP 8.2, PDO; cần bật `pdo_mysql` và `mbstring` |
| Database | MariaDB 10.4 trên XAMPP |
| Web server | Apache của XAMPP |

Các phiên bản npm cụ thể được khóa trong [package-lock.json](package-lock.json). Dùng `npm ci` để cài theo lockfile.

## Hai phần của dự án

Repo này chứa **frontend, SQL khởi tạo và các migration**. Backend PHP là một repo riêng:

| Phần | Repo |
| --- | --- |
| Frontend + SQL | [ngtdat161005/gym-fitness-react](https://github.com/ngtdat161005/gym-fitness-react) |
| Backend API | [ngtdat161005/gym-api](https://github.com/ngtdat161005/gym-api) |

```sh
git clone https://github.com/ngtdat161005/gym-fitness-react.git
git clone https://github.com/ngtdat161005/gym-api.git <XAMPP>/htdocs/gym-api
```

`npm ci` chỉ cài frontend, không tải hoặc khởi tạo backend.

```text
gym-fitness-react/             Repo frontend hiện tại
  database/
  public/
  src/

<XAMPP>/htdocs/gym-api/        Repo backend PHP riêng
  admin/
  auth/
  config/
  includes/
  member/
  public/
```

## Chạy trên máy local

### 1. Chuẩn bị backend

1. Đặt thư mục backend ở `<XAMPP>/htdocs/gym-api`.
2. Nếu chưa có `config/db.php`, sao chép từ `config/db.example.php` trong repo backend.
3. Điền host, database, cổng, user và mật khẩu MySQL của máy chạy vào `config/db.php`.
4. Bật **Apache** và **MySQL** trong XAMPP.

Database dùng tên `gym_fitness`. Cổng MySQL mặc định thường là `3306`; file cấu hình mẫu của dự án đang dùng `3307`.
Điều chỉnh theo máy chạy. Đây là cổng MySQL, không phải cổng Apache.

`config/db.php` được Git bỏ qua để giữ thông tin kết nối ở máy local. Không đưa thông tin kết nối thật vào README hoặc commit.

### 2. Khởi tạo database

Mở phpMyAdmin, chọn **Import**, rồi chọn [database/gym_fitness.sql](database/gym_fitness.sql).
File tạo database, tám bảng, khóa ngoại, CHECK constraints và dữ liệu mẫu.

> **Chú ý:** file SQL có `DROP TABLE`. Import sẽ tạo lại bảng và thay dữ liệu hiện có.
> Nếu cần giữ dữ liệu, hãy Export bản sao lưu trước. Không import lại seed chỉ để cập nhật vài dòng nội dung.

[database/migrations/](database/migrations/) dành cho database từ phiên bản cũ.
Đọc điều kiện trong từng file trước khi dùng; database vừa tạo từ seed hiện tại đã có các thay đổi đó.

### 3. Chạy frontend

Mở terminal tại thư mục `gym-fitness-react`, sau khi Apache và MySQL đã hoạt động:

```sh
npm ci
npm run dev
```

Mở đúng URL Vite in trong terminal, thường là `http://127.0.0.1:5173`.
Nếu cổng đang bận, Vite có thể chọn cổng khác. Có thể chọn cổng riêng bằng:

```sh
npm run dev -- --port 5174 --strictPort
```

Trong chế độ dev, Vite chuyển request `/gym-api/*` đến Apache tại `http://127.0.0.1`.
Nếu Apache dùng cổng khác, điều chỉnh `server.proxy` trong [vite.config.js](vite.config.js).
Frontend và API cần đi qua cùng origin của dev server để dùng cookie session.

### 4. Kiểm tra kết nối

Mở `http://127.0.0.1/gym-api/public/plans.php`: kết quả phải là JSON với sáu gói active trong dữ liệu mẫu.
Sau đó mở trang Membership trên frontend để kiểm tra dữ liệu được tải qua proxy.

## Tài khoản demo

Các tài khoản dưới đây được tạo khi import SQL mẫu:

| Tài khoản | Email | Tình huống |
| --- | --- | --- |
| Admin | `admin@gymfitness.test` | Quản lý Classes, Members và Trainers |
| An | `an.nguyen@gymfitness.test` | Diamond, có quyền đặt lớp khi gói còn hiệu lực |
| Bình | `binh.tran@gymfitness.test` | VIP, có quyền đặt lớp khi gói còn hiệu lực |
| Chi | `chi.le@gymfitness.test` | Gói đã hết hạn |
| Dũng | `dung.pham@gymfitness.test` | Chưa được gán gói |
| Em | `em.vo@gymfitness.test` | Gold, không có quyền đặt lớp nhóm |

Mật khẩu mẫu được ghi ở phần dữ liệu demo trong `database/gym_fitness.sql`.
Ngày hết hạn và các buổi tập cũng là dữ liệu cố định; trạng thái thực tế phụ thuộc ngày chạy và thay đổi đã thực hiện trong ứng dụng.
Chọn tháng **December 2026** để xem phần lớn lịch mẫu.

## Các trang chính

| Khu vực | Route |
| --- | --- |
| Công khai | `/`, `/classes`, `/classes/:id`, `/membership`, `/contact` |
| Tài khoản | `/register`, `/login`, `/profile` |
| Hội viên | `/my-membership`, `/my-bookings` |
| Admin | `/admin/classes`, `/admin/members`, `/admin/trainers` |

Classes của Admin dùng `?tab=list`, `?tab=schedule` và `?tab=bookings` để giữ tab đang mở trong URL.
React bảo vệ điều hướng; PHP kiểm tra quyền trên từng request.

## Cấu trúc mã nguồn

```text
src/
  components/    Header, Footer, lịch và các thành phần dùng chung
  context/       Phiên đăng nhập, dữ liệu công khai và lịch Admin
  data/          Metadata, quyền lợi hội viên và ba cơ sở
  hooks/         Lấy dữ liệu API và cập nhật metadata trang
  layouts/       Layout công khai và Admin
  pages/         Các trang và component thuộc từng trang
  utils/         Validation, ngày giờ và xử lý lịch
  api.js         Gọi PHP API, gửi JSON và cookie session
  App.jsx        Khai báo route
  theme.js       Theme Material UI
```

## Kiểm tra và build

```sh
npm run lint
npm run build
npm run preview
```

- `lint` kiểm tra JavaScript/JSX và không chấp nhận warning.
- `build` tạo frontend trong `dist/`. Thư mục này không chứa PHP hoặc database.
- `preview` mở server xem trước bản build. Vite 4 kế thừa proxy API từ cấu hình dev, nên Apache và MySQL vẫn phải chạy.

Build thành công không thay thế việc kiểm tra đăng nhập, CRUD, đặt/hủy lớp và dữ liệu lưu trong database.

## Trạng thái triển khai và giới hạn

- Cách chạy tích hợp hiện tại là **Vite dev + Apache/PHP + MariaDB**.
- Bản build hiện dùng đường dẫn asset tương đối. Mở thẳng hoặc tải lại `/classes/1` trên preview làm request JavaScript đến `/classes/assets/` và nhận 404.
- Triển khai tại `/gym-fitness/` trên Apache còn cần thống nhất base URL, router `basename` và fallback cho deep link.
- Đã thử triển khai công khai bên ngoài repo: Nginx phục vụ bản build (base `/`) và chuyển API sang PHP-CGI,
  đưa ra Internet bằng Cloudflare Quick Tunnel với database demo riêng. Đây là bản demo tạm thời, chạy trên máy cá nhân;
  địa chỉ thay đổi mỗi lần khởi động và không có cam kết uptime. Cấu hình của bản demo không nằm trong repo.
- Chưa có bộ regression test tự động được duy trì trong repo.
- Báo cáo PDF và ERD của bài nộp được chuẩn bị riêng; chưa nằm trong repo này.

## Xử lý lỗi thường gặp

| Hiện tượng | Kiểm tra |
| --- | --- |
| API trả HTML hoặc “invalid JSON response” | Apache đã bật, backend đúng thư mục, URL `/gym-api/` và proxy đúng cổng |
| Không kết nối database | MySQL đang chạy; kiểm tra database, cổng và thông tin trong `config/db.php` |
| Member không thấy Book class | Chọn ngày cụ thể; kiểm tra gói Diamond/VIP có hiệu lực vào ngày buổi tập |
| Không thấy lịch mẫu | Chọn December 2026; kiểm tra bộ lọc loại lớp và dữ liệu SQL |
| Tải lại deep link trên Apache bị 404 | Cần cấu hình triển khai SPA; đây không phải cấu hình dev của Vite |

## Tài liệu sử dụng

- [React 18](https://18.react.dev/learn)
- [Material UI 5](https://v5.mui.com/material-ui/getting-started/)
- [React Router 6](https://reactrouter.com/6.30.6/start/overview)
- [PHP PDO](https://www.php.net/manual/en/book.pdo.php)
- [MariaDB](https://mariadb.com/docs/)

Phần chọn membership được chuyển từ mẫu Lucian UX/UI Prompt #056; ghi chú nguồn và bản quyền được giữ trong component tương ứng.
