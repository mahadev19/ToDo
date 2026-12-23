const API_URL = 'http://localhost:3000/todos'

async function request(url, method = 'GET', body) {
  const response = await fetch(url, {
    method,
    headers: body && { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  })
  if (!response.ok) {
    const error = new Error(`Request failed with status ${response.status}`)
    error.status = response.status
    throw error
  }
  return response.json()
}

function taskUrl(id) {
  return `${API_URL}/${encodeURIComponent(id)}`
}

export function getTasks() {
  return request(API_URL)
}

export function getTask(id) {
  return request(taskUrl(id))
}

// `details` holds the optional fields: dueDate and priority.
export function createTask(title, details = {}) {
  return request(API_URL, 'POST', { title, done: false, ...details })
}

export function updateTask(id, changes) {
  return request(taskUrl(id), 'PATCH', changes)
}

export function deleteTask(id) {
  return request(taskUrl(id), 'DELETE')
}
