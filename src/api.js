export async function apiFetch(path, options = {}) {
  let apiPath = path

  if (apiPath.startsWith('/')) {
    apiPath = apiPath.slice(1)
  }

  const requestOptions = {
    ...options,
    credentials: 'same-origin',
    headers: {
      Accept: 'application/json',
      ...options.headers
    }
  }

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

  if (!response.ok) {
    let message = 'The request could not be completed.'

    if (data && data.message) {
      message = data.message
    }

    const error = new Error(message)
    error.status = response.status
    throw error
  }

  return data
}
