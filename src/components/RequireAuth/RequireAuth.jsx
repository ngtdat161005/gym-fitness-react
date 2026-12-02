/*
 * GHI CHÚ HỌC TẬP
 * Mục đích: chặn hiển thị route khi chưa biết session, chưa đăng nhập hoặc sai role yêu cầu.
 * Được gọi bởi: cấu hình Route trong App.jsx; prop role tùy chọn là member hoặc admin.
 * Kết quả: trạng thái chờ/lỗi, Navigate đến trang khác hoặc Outlet chứa trang được phép.
 * Phụ thuộc: AuthContext từ AuthProvider, React Router và MUI; quyền ghi dữ liệu vẫn được PHP kiểm tra
 * riêng.
 */

import { useContext } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import AuthContext from '../../context/AuthContext.js'

function RequireAuth({ role }) {
  const { user, loading, error } = useContext(AuthContext)
  const location = useLocation()

  // Đợi me.php xong: nếu redirect ngay khi user còn null, người đã có session cũng bị đẩy nhầm đến Login.
  if (loading) {
    return (
      <Box role="status" aria-label="Checking your session" sx={{ p: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Box>
    )
  }

  // Lỗi tải session khác với chưa đăng nhập; giữ thông báo và cho tải lại thay vì kết luận user là guest.
  if (error) {
    return (
      <Box sx={{ p: 4 }}>
        <Alert severity="error">Unable to check your session. {error}</Alert>
        <Button onClick={() => window.location.reload()} sx={{ mt: 2 }}>
          Try again
        </Button>
      </Box>
    )
  }

  // Lưu location trong state.from để Login biết đường quay lại sau xác thực, kể cả query/hash của buổi được
  // chọn.
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  // Đây là chặn giao diện theo role; request gửi trực tiếp vẫn phải qua require_member/require_admin ở PHP.
  if (role && user.role !== role) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default RequireAuth
