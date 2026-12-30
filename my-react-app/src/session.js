const STORAGE_KEY = 'session'

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

// { user, token } from the last log in, or null. Saved in the browser,
// so a refresh doesn't log you out.
let session = readSaved()

export function getSession() {
  return session
}

export function saveSession({ user, token }) {
  session = { user, token }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
}

export function clearSession() {
  session = null
  localStorage.removeItem(STORAGE_KEY)
}
