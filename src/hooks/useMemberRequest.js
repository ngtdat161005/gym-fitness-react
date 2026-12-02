/*
 * GHI CHÚ HỌC TẬP
 * Mục đích: tải dữ liệu API cho các trang đã có user, đồng thời quản lý loading/error và nút tải lại.
 * Được gọi bởi: Profile, My Membership, My Bookings, MemberBookingAction và các trang quản trị.
 * Kết quả: {data, loading, error, reload}; keepPreviousData cho phép giữ danh sách cũ trong lúc tải mới.
 * Phụ thuộc: AuthContext với user đã đăng nhập, api.js và useEffect/useState; hook đọc user.id nên không
 * dùng trực tiếp cho guest.
 */

import { useContext, useEffect, useState } from 'react'
import AuthContext from '../context/AuthContext.js'
import { apiFetch } from '../api.js'

function useMemberRequest(path, { keepPreviousData = false } = {}) {
  const { user } = useContext(AuthContext)
  const userId = user.id
  const [revision, setRevision] = useState(0)
  const [result, setResult] = useState({ data: null, loading: true, error: '' })

  // Dependencies phản ánh dữ liệu cần tải: path đổi bộ lọc, userId đổi tài khoản, revision yêu cầu tải lại,
  // còn keepPreviousData quyết định có giữ data cũ khi bắt đầu lượt mới hay không.
  useEffect(() => {
    const controller = new AbortController()
    setResult((current) => ({ data: keepPreviousData ? current.data : null, loading: true, error: '' }))

    async function loadData() {
      try {
        const data = await apiFetch(path, { signal: controller.signal })
        // Bỏ qua lượt cũ đã bị hủy để phản hồi chậm không ghi đè danh sách của path/user mới.
        if (!controller.signal.aborted) {
          setResult({ data, loading: false, error: '' })
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setResult({ data: null, loading: false, error: error.message })
        }
      }
    }

    loadData()
    // Cleanup chạy trước Effect mới hoặc khi unmount; hủy fetch cũ và không hiển thị AbortError như lỗi cho
    // người dùng.
    return () => controller.abort()
  }, [path, userId, revision, keepPreviousData])

  // Tăng revision để dependency đổi dù path không đổi; dạng updater lấy giá trị hiện tại, tránh cộng trên
  // state cũ.
  function reload() {
    setRevision((current) => current + 1)
  }

  return { ...result, reload }
}

export default useMemberRequest
