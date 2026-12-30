import { request } from './request.js'

const API_URL = 'http://localhost:4000/api/v1/tasks'

function taskUrl(id) {
  return `${API_URL}/${encodeURIComponent(id)}`
}

// Fills in fields the pages rely on, in case a saved task is missing them.
function withDefaults(task) {
  return { ...task, title: task.title ?? 'Untitled task', done: task.done ?? false }
}

export async function getTasks() {
  const tasks = await request(API_URL)
  return tasks.map(withDefaults)
}

export async function getTask(id) {
  return withDefaults(await request(taskUrl(id)))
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
