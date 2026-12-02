/*
 * GHI CHÚ HỌC TẬP
 * Mục đích: hiển thị khả năng đặt buổi đã chọn và gửi thao tác đặt sau khi người dùng xác nhận.
 * Được gọi bởi: phần buổi đã chọn của ClassDetails qua MemberBookingAction với session/tên lớp/HLV.
 * Kết quả: giao diện Book class, Booked, thông báo hoặc Login to book; không trả dữ liệu ra ngoài
 * component.
 * Phụ thuộc: useMemberRequest, api.js, React Router, MUI, facilities.js; booking-status.php và book.php.
 */

import { useState } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import Chip from '@mui/material/Chip'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogActions from '@mui/material/DialogActions'
import useMemberRequest from '../../hooks/useMemberRequest.js'
import DataStatus from '../../components/DataStatus/DataStatus.jsx'
import { apiFetch } from '../../api.js'
import { getFacilityName } from '../../data/facilities.js'

function MemberBookingAction({ session, className, trainerName }) {
  // Request thứ nhất chỉ hỏi trạng thái để chọn nút/thông báo; chưa tạo booking và không giữ chỗ.
  // Request POST trong bookClass mới đặt thật; PHP phải kiểm tra lại vì tình trạng có thể đã đổi sau lượt
  // GET.
  const status = useMemberRequest('member/booking-status.php?sessionId=' + session.id)
  const location = useLocation()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [needsLogin, setNeedsLogin] = useState(false)
  const booked = Boolean(success) || status.data?.booked

  // Không cho đóng dialog khi đang gửi để trạng thái xác nhận không đổi giữa chừng.
  function closeConfirm() {
    if (!submitting) setConfirmOpen(false)
  }

  async function bookClass() {
    // Chặn xử lý lại khi UI đang gửi, đồng thời vô hiệu hóa nút ở JSX; backend vẫn cần chống trùng bằng
    // transaction/UNIQUE.
    if (submitting) return
    setSubmitting(true)
    setError('')

    try {
      // Chỉ gửi sessionId; user, quyền membership và sức chứa do server xác định, không lấy từ dữ liệu client
      // tự khai.
      const result = await apiFetch('member/book.php', {
        method: 'POST', body: { sessionId: session.id }
      })
      setSuccess(result.message)
      setConfirmOpen(false)
    } catch (error) {
      setError(error.message)
      setConfirmOpen(false)
      // 401 nghĩa là cần đăng nhập lại nên đổi sang Login to book và giữ location để quay lại.
      // Lỗi khác vẫn hiện message và tải lại trạng thái vì điều kiện đặt có thể đã thay đổi; không tự retry
      // POST.
      if (error.status === 401) {
        setNeedsLogin(true)
      } else {
        status.reload()
      }
    // Luôn mở lại thao tác sau khi request kết thúc, dù thành công hay thất bại.
    } finally {
      setSubmitting(false)
    }
  }

  if (needsLogin) {
    return (
      <Box>
        <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
        <Button component={RouterLink} to="/login" state={{ from: location }} variant="contained">Login to book</Button>
      </Box>
    )
  }

  return (
    <Box>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      {booked ? (
        <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Chip label="Booked" color="success" size="small" />
          <Button component={RouterLink} to="/my-bookings" variant="outlined"
            sx={{ color: 'membership.accent', borderColor: 'membership.accent' }}>My bookings</Button>
        </Box>
      ) : status.loading || status.error ? (
        <DataStatus loading={status.loading} error={status.error} onRetry={status.reload} />
      ) : status.data?.canBook ? (
        <Button variant="contained" onClick={() => { setError(''); setConfirmOpen(true) }}>Book class</Button>
      ) : (
        <Box>
          <Alert severity="info" sx={{ mb: 2 }}>{status.data?.message}</Alert>
          {status.data?.membershipRequired && (
            <Button component={RouterLink} to="/membership" variant="outlined"
              sx={{ color: 'membership.accent', borderColor: 'membership.accent' }}>View plans</Button>
          )}
        </Box>
      )}
      <Dialog open={confirmOpen} onClose={closeConfirm} fullWidth maxWidth="xs"
        aria-labelledby="book-class-title" aria-describedby="book-class-description">
        <DialogTitle id="book-class-title">Confirm booking</DialogTitle>
        <DialogContent>
          <DialogContentText id="book-class-description" sx={{ overflowWrap: 'anywhere' }}>
            {className}<br />
            {new Date(session.date + 'T12:00:00').toLocaleDateString('en-GB')} · {session.startTime} – {session.endTime}<br />
            Trainer: {trainerName}<br />
            Location: {getFacilityName(session.facility)}
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ flexWrap: 'wrap', gap: 1 }}>
          <Button onClick={closeConfirm} disabled={submitting} sx={{ color: 'membership.accent' }}>Back</Button>
          <Button onClick={bookClass} variant="contained" disabled={submitting}>
            {submitting ? 'Booking...' : 'Confirm booking'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default MemberBookingAction
