/*
 * GHI CHÚ HỌC TẬP
 * Mục đích: đổi giờ/phút, xác định khung buổi và tính vị trí các thẻ session trên lịch.
 * Được gọi bởi: PublicWeeklySchedule, AdminDayColumn và các phần nhập/lọc giờ của lịch.
 * Kết quả: các hàm trả giờ/khung; getSessionLayout trả mảng {session, column, columns, top, height}.
 * Phụ thuộc: các hằng/hàm trong file; không gọi API. Luật thời gian phía server còn nằm trong
 * config/rules.php.
 */

export const pixelsPerHour = 72

export const schedulePeriods = [
  { id: 'morning', label: 'Morning', start: 420, end: 720 },
  { id: 'afternoon', label: 'Afternoon', start: 720, end: 1080 },
  { id: 'evening', label: 'Evening', start: 1080, end: 1320 }
]

export function timeToMinutes(time) {
  if (!time) return NaN
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

export function minutesToTime(minutes) {
  const hours = String(Math.floor(minutes / 60)).padStart(2, '0')
  const remainder = String(minutes % 60).padStart(2, '0')
  return hours + ':' + remainder
}

export function getSessionEndTime(startTime) {
  const end = timeToMinutes(startTime) + 120
  if (!Number.isFinite(end) || end >= 1440) return ''
  return minutesToTime(end)
}

export function getSessionPeriod(startTime, endTime) {
  const start = timeToMinutes(startTime)
  const end = timeToMinutes(endTime)
  return schedulePeriods.find((period) => {
    return start >= period.start && end <= period.end && start < end
  })
}

// Thuật toán gồm hai pha: nhóm các session có khoảng giờ nối chồng nhau, rồi cấp cột trong từng nhóm.
// Hàm dùng đúng danh sách được caller truyền vào; caller chịu trách nhiệm chọn ngày/khung trước khi gọi.
export function getSessionLayout(sessions, period) {
  // Sao chép trước khi sort để tính layout không thay đổi thứ tự mảng dữ liệu của caller.
  const sorted = [...sessions].sort((first, second) => {
    return timeToMinutes(first.startTime) - timeToMinutes(second.startTime)
  })
  const groups = []
  let group = []
  let groupEnd = 0

  // Pha 1: groupEnd là giờ kết thúc muộn nhất của nhóm. start >= groupEnd mới mở nhóm khác;
  // hai buổi chỉ tiếp giáp đầu/cuối không chồng nhau, còn chuỗi chồng gián tiếp vẫn thuộc cùng một nhóm.
  for (const session of sorted) {
    const start = timeToMinutes(session.startTime)
    if (group.length > 0 && start >= groupEnd) {
      groups.push(group)
      group = []
      groupEnd = 0
    }
    group.push(session)
    groupEnd = Math.max(groupEnd, timeToMinutes(session.endTime))
  }
  if (group.length > 0) groups.push(group)

  const positions = []
  // Pha 2: laneEnds lưu giờ kết thúc của buổi gần nhất ở mỗi cột trong nhóm hiện tại.
  for (const overlappingSessions of groups) {
    const laneEnds = []
    const groupPositions = []

    for (const session of overlappingSessions) {
      const start = timeToMinutes(session.startTime)
      const end = timeToMinutes(session.endTime)
      // Tái sử dụng cột đã rảnh tại start; nếu chưa có cột rảnh thì thêm cột mới, tránh các thẻ chồng giờ đè
      // lên nhau.
      let column = laneEnds.findIndex((laneEnd) => laneEnd <= start)
      if (column === -1) column = laneEnds.length
      laneEnds[column] = end

      // Đổi phút thành pixel: top tính từ đầu period, height theo thời lượng; chiều cao thể hiện cả khoảng
      // thời gian buổi tập.
      groupPositions.push({
        session,
        column,
        top: (start - period.start) * pixelsPerHour / 60,
        height: (end - start) * pixelsPerHour / 60
      })
    }
    // Chờ xếp hết nhóm mới biết số cột tối đa; gán cùng columns cho các thẻ để caller tính độ rộng nhất quán.
    for (const position of groupPositions) {
      positions.push({ ...position, columns: laneEnds.length })
    }
  }
  return positions
}
