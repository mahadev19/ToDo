import { clearSession, getSession } from '../session.js'

// Sends JSON to the Node server and returns its JSON answer.
// On failure, throws an error with the server's message and status.
export async function request(url, method = 'GET', body) {
  const token = getSession()?.token
  const headers = {}
  if (body) headers['Content-Type'] = 'application/json'
  // Proves to the server who is asking.
  if (token) headers.Authorization = `Bearer ${token}`

  const response = await fetch(url, {
    method,
    headers,
    body: body && JSON.stringify(body),
  })
  // The token has expired, so start again from the log in page.
  if (response.status === 401 && token) {
    clearSession()
    window.location.assign('/login')
  }
  if (!response.ok) {
    const data = await response.json().catch(() => null)
    const error = new Error(
      data?.error ?? `Request failed with status ${response.status}`,
    )
    error.status = response.status
    throw error
  }
  // A successful delete has no body.
  if (response.status === 204) return null
  return response.json()
}
