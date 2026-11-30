# Gym Fitness

Website quản lý phòng tập với React 18, MUI 5, Vite 4 và PHP/MySQL.

## Môi trường

- XAMPP: Apache, PHP 8 và MariaDB (dịch vụ MySQL trong XAMPP).
- Node.js 18 trở lên và npm.

## Backend và database

1. Đặt backend PHP riêng tại `htdocs/gym-api` của XAMPP.
2. Bật **Apache** và **MySQL** trong XAMPP trước khi chạy frontend.
3. Mở phpMyAdmin, chọn **Import**, chọn `database/gym_fitness.sql` rồi thực hiện.
   File SQL tạo database `gym_fitness` và dữ liệu mẫu.

**Cảnh báo:** SQL có `DROP TABLE`, sẽ tạo lại các bảng và thay dữ liệu đang có.
Chỉ import để tạo lại dữ liệu mẫu. Nếu có dữ liệu cần giữ, hãy **Export** sao lưu trước.

Nếu chưa có `gym-api/config/db.php`, sao chép từ `config/db.example.php` của backend.
Điền host, database, cổng, user và mật khẩu MySQL của máy chạy:

- Database: `gym_fitness`.
- Cổng mặc định của XAMPP là `3306`; máy phát triển dự án dùng `3307`.
- `db.php` và `db.example.php` của máy phát triển hiện dùng `3307`.
- Không mặc định user luôn là `root` hoặc mật khẩu luôn để trống.
- Không đưa thông tin kết nối thật vào Git.

## Chạy dev

Mở terminal tại thư mục frontend, sau khi Apache/MySQL đã chạy:

```sh
npm ci
npm run dev
```

Mở URL Vite in trong terminal, thường là `http://127.0.0.1:5173`.
Vite chuyển request `/gym-api` tới Apache tại `http://127.0.0.1`.
Nếu Apache dùng địa chỉ/cổng khác, cần điều chỉnh proxy cho phù hợp.

Kiểm tra frontend:

```sh
npm run lint
npm run build
```

## Tài khoản demo

Các tài khoản sau được tạo khi import file SQL hiện tại:

| Tài khoản | Email | Tình huống |
| --- | --- | --- |
| Admin | `admin@gymfitness.test` | Quản trị Classes, Members và Trainers |
| An | `an.nguyen@gymfitness.test` | Gói Diamond |
| Bình | `binh.tran@gymfitness.test` | Gói VIP |
| Chi | `chi.le@gymfitness.test` | Gói đã hết hạn |
| Dũng | `dung.pham@gymfitness.test` | Chưa có gói |
| Em | `em.vo@gymfitness.test` | Gói Gold, không được đặt lớp nhóm |

Mật khẩu demo: Admin dùng `Admin@123`; năm tài khoản hội viên dùng `Member@123`.
Trạng thái còn hạn/hết hạn phụ thuộc ngày chạy và dữ liệu đã được thay đổi sau khi import.

## Cấu trúc thư mục

```text
gym-fitness-react/
  database/       SQL tạo dữ liệu mẫu và các migration
  public/         Ảnh và tài nguyên tĩnh
  src/
    components/   Thành phần giao diện dùng chung
    context/      Xác thực và dữ liệu API
    data/         Metadata, hạng hội viên và cơ sở
    hooks/        Hook lấy dữ liệu và metadata
    layouts/      Layout công khai và Admin
    pages/        Các trang công khai, tài khoản và Admin
    utils/        Hàm hỗ trợ và kiểm tra dữ liệu
    api.js        Hàm gọi PHP API
    App.jsx       Khai báo route
  index.html
  vite.config.js

htdocs/gym-api/   Backend PHP riêng; không nằm trong src của frontend
  auth/
  member/
  admin/
  public/
  includes/
  config/
```

## Đóng gói

(cập nhật ở Phase D)
