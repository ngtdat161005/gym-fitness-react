/*
 * GHI CHÚ HỌC TẬP
 * Mục đích: tìm/lọc hội viên, mở chi tiết một hàng và tải lại danh sách sau khi gán gói.
 * Được gọi bởi: route /admin/members trong AdminLayout sau RequireAuth role admin.
 * Kết quả: bảng MemberRow và trạng thái loading/error/rỗng; tìm tên/email qua API, số điện thoại lọc phía
 * client.
 * Phụ thuộc: useMemberRequest, MemberRow.jsx, DataStatus, MUI; admin/members.php và logic gán gói ở
 * component con.
 */

import { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import Chip from '@mui/material/Chip'
import Paper from '@mui/material/Paper'
import TableContainer from '@mui/material/TableContainer'
import Table from '@mui/material/Table'
import TableHead from '@mui/material/TableHead'
import TableBody from '@mui/material/TableBody'
import TableRow from '@mui/material/TableRow'
import TableCell from '@mui/material/TableCell'
import DataStatus from '../../../components/DataStatus/DataStatus.jsx'
import useMemberRequest from '../../../hooks/useMemberRequest.js'
import MemberRow from './MemberRow.jsx'

const planFilters = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active plan' },
  { value: 'none', label: 'No active plan' }
]

function matchesPlanFilter(member, filter) {
  if (filter === 'active') return member.membership !== null
  if (filter === 'none') return member.membership === null
  return true
}

function matchesPhone(member, query) {
  const digits = query.replace(/\D/g, '')
  const phone = (member.phone || '').replace(/\D/g, '')
  return digits.length > 0 && phone.includes(digits)
}

function AdminMembers() {
  // search cập nhật ngay theo ô nhập; query chỉ đổi sau khoảng chờ để không gọi API cho từng lần gõ.
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [openId, setOpenId] = useState(null)

  // Wait 300 ms after the last key press before searching (debounce)
  // Mỗi lần search đổi sẽ tạo hẹn giờ 300 ms; chỉ lần gõ cuối còn đủ thời gian mới cập nhật query đã trim.
  useEffect(() => {
    const timer = setTimeout(() => setQuery(search.trim()), 300)
    // Cleanup xóa hẹn giờ cũ khi gõ tiếp hoặc unmount; nếu không, các từ khóa cũ vẫn lần lượt kích hoạt tìm
    // kiếm.
    return () => clearTimeout(timer)
  }, [search])

  // members.php searches name and email. When the search looks like a phone number,
  // load every member and match the phone number here instead.
  const isPhoneSearch = /^[0-9+().\s-]+$/.test(query)
  // API hiện chỉ tìm tên/email. Với chuỗi giống số điện thoại, gửi q rỗng để tải danh sách rồi lọc phone tại
  // client;
  // matchesPhone bỏ ký tự không phải chữ số trước khi so khớp, còn bộ lọc gói luôn chạy ở client.
  const serverQuery = isPhoneSearch ? '' : query
  const members = useMemberRequest('admin/members.php?q=' + encodeURIComponent(serverQuery), {
    // Giữ data cũ trong lúc chờ phản hồi để bảng không mất hết hàng mỗi lần đổi query; loading vẫn được hiển
    // thị.
    keepPreviousData: true
  })

  const visibleMembers = (members.data || []).filter((member) => {
    if (!matchesPlanFilter(member, filter)) return false
    if (isPhoneSearch) return matchesPhone(member, query)
    return true
  })

  function handleSearchChange(event) {
    setSearch(event.target.value)
    // Đóng hàng chi tiết khi đổi tìm kiếm để không giữ ngữ cảnh của một hội viên vừa bị lọc khỏi danh sách.
    setOpenId(null)
  }

  function handleFilterClick(value) {
    setFilter(value)
    setOpenId(null)
  }

  return (
    <Box>
      <Typography component="h1" variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>Members</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        View member details, review plan history and assign a membership plan.
      </Typography>

      <Paper variant="outlined" sx={{ p: { xs: 1.5, sm: 2 } }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mb: 2 }}>
          <TextField label="Search name, email or phone" size="small" value={search}
            onChange={handleSearchChange} inputProps={{ maxLength: 150 }} sx={{ flex: '1 1 260px' }} />
          {planFilters.map((item) => (
            <Chip
              key={item.value}
              label={item.label}
              clickable
              aria-pressed={filter === item.value}
              color={filter === item.value ? 'primary' : 'default'}
              variant={filter === item.value ? 'filled' : 'outlined'}
              onClick={() => handleFilterClick(item.value)}
            />
          ))}
        </Box>

        <DataStatus loading={members.loading} error={members.error} onRetry={members.reload}
          empty={!members.loading && !members.error && visibleMembers.length === 0}
          emptyMessage="No members found." />

        <TableContainer aria-busy={members.loading}>
          <Table aria-label="Members" sx={{ minWidth: 850 }}>
            <TableHead>
              <TableRow>
                <TableCell>Member</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Plan</TableCell>
                <TableCell>Valid until</TableCell>
                <TableCell aria-label="Details" />
              </TableRow>
            </TableHead>
            <TableBody>
              {visibleMembers.map((member) => (
                <MemberRow
                  key={member.id}
                  member={member}
                  open={openId === member.id}
                  onToggle={() => setOpenId(openId === member.id ? null : member.id)}
                  onAssigned={members.reload}
                />
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  )
}

export default AdminMembers
