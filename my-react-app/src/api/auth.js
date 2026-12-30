import { request } from './request.js'

const API_URL = 'http://localhost:4000/api/v1/auth'

// Both return { user: { id, name, email } }. Logging in also returns a token.
// If the server refuses, `request` throws an error with the server's message.
export function registerUser({ name, email, password }) {
  return request(`${API_URL}/register`, 'POST', { name, email, password })
}

export function loginUser({ email, password }) {
  return request(`${API_URL}/login`, 'POST', { email, password })
}
