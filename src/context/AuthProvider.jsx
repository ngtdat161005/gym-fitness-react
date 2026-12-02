/*
 * GHI CHÚ HỌC TẬP
 * Mục đích: giữ user/loading/error và chia sẻ các thao tác tài khoản qua AuthContext.
 * Được gọi bởi: main.jsx bọc App; Header, Login, Register, Profile và RequireAuth đọc context này.
 * Kết quả: render children trong Provider; login trả user, các thao tác khác gọi API tương ứng.
 * Phụ thuộc: AuthContext.js, api.js; auth/me.php, login.php, register.php, logout.php và
 * member/profile.php.
 */

import { useEffect, useState } from 'react'
import AuthContext from './AuthContext.js'
import { apiFetch } from '../api.js'

function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  // user = null lúc khởi tạo chưa chứng minh là guest; RequireAuth phải đợi loading kết thúc trước khi
  // redirect.
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Khôi phục session khi Provider được mount, không gọi lại sau mỗi lần render; StrictMode có thể chạy lại
  // setup/cleanup khi dev.
  useEffect(() => {
    const controller = new AbortController()

    async function loadSession() {
      try {
        const data = await apiFetch('auth/me.php', {
          signal: controller.signal
        })
        // Chỉ nhận kết quả của lượt còn hiệu lực; lượt đã bị cleanup không được ghi đè trạng thái hiện tại.
        if (!controller.signal.aborted) {
          setUser(data.user)
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadSession()

    // Hủy lượt tải me.php khi cleanup để tránh nhận phản hồi cũ; việc hủy fetch không đảm bảo server chưa xử
    // lý request.
    return () => controller.abort()
  }, [])

  async function login(email, password) {
    // Sau khi PHP xác thực và tạo session, dùng user do server trả về để Header/RequireAuth cập nhật ngay.
    const data = await apiFetch('auth/login.php', {
      method: 'POST',
      body: { email, password }
    })
    setUser(data.user)
    setError('')
    return data.user
  }

  async function register(fullName, email, password, phone = '') {
    return apiFetch('auth/register.php', {
      method: 'POST',
      body: { fullName, email, password, phone }
    })
  }

  async function updateProfile(fullName, phone) {
    // Ghi nhớ tài khoản lúc gửi sửa hồ sơ để phản hồi đến muộn không đổi tên của một user khác vừa đăng nhập.
    const accountId = user.id
    const data = await apiFetch('member/profile.php', {
      method: 'POST', body: { fullName, phone }
    })
    setUser((current) => {
      if (!current || current.id !== accountId) return current
      return { ...current, name: data.fullName }
    })
    return data
  }

  // Chỉ xóa user phía React sau khi API đăng xuất thành công, tránh UI báo guest nhưng session server vẫn
  // còn.
  async function logout() {
    await apiFetch('auth/logout.php', { method: 'POST' })
    setUser(null)
    setError('')
  }

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
