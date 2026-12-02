/*
 * GHI CHÚ HỌC TẬP
 * Mục đích: gom cách gọi API PHP, gửi JSON và chuyển phản hồi lỗi thành Error dùng chung.
 * Được gọi bởi: các provider, hook tải dữ liệu và handler ở trang/component.
 * Kết quả: Promise chứa JSON khi HTTP thành công; reject Error có .status nếu phản hồi lỗi/JSON không đọc
 * được.
 * Phụ thuộc: fetch của trình duyệt và các endpoint dưới /gym-api/; không tự xác thực hoặc truy vấn DB.
 */

export async function apiFetch(path, options = {}) {
  let apiPath = path

  if (apiPath.startsWith('/')) {
    apiPath = apiPath.slice(1)
  }

  const requestOptions = {
    ...options,
    // Gửi/nhận cookie session với API cùng origin; nhờ PHPSESSID, PHP biết user của request này.
    // Khi dev, Vite proxy /gym-api để trình duyệt vẫn gọi cùng origin; tùy chọn này không tự cho phép cookie
    // khác origin.
    credentials: 'same-origin',
    headers: {
      Accept: 'application/json',
      ...options.headers
    }
  }

  // JSON.stringify đi cùng Content-Type để read_json() ở PHP đọc đúng; dữ liệu GET thường nằm trong query
  // string.
  if (options.body !== undefined) {
    requestOptions.headers['Content-Type'] = 'application/json'
    requestOptions.body = JSON.stringify(options.body)
  }

  const response = await fetch('/gym-api/' + apiPath, requestOptions)
  let data

  try {
    data = await response.json()
  } catch {
    const error = new Error('The server returned an invalid JSON response.')
    error.status = response.status
    throw error
  }

  // fetch vẫn resolve với HTTP 401/403/409/500, nên phải tự kiểm tra response.ok rồi ném Error.
  if (!response.ok) {
    let message = 'The request could not be completed.'

    if (data && data.message) {
      message = data.message
    }

    const error = new Error(message)
    // Gắn status vào Error để component phân biệt hết phiên (401) với lỗi nghiệp vụ hoặc lỗi server; message
    // để hiển thị.
    error.status = response.status
    throw error
  }

  return data
}
