import * as tasksService from '../services/tasks.service.js';

// Express 5 passes errors from async functions to the error handler,
// so these don't need try/catch.

function isValidTitle(title) {
  return typeof title === 'string' && title.trim() !== '';
}

function sendNotFound(res) {
  res.status(404).json({ error: 'Task not found' });
}

export async function list(req, res) {
  res.json(await tasksService.listTasks());
}

export async function getOne(req, res) {
  const task = await tasksService.getTask(req.params.id);
  if (!task) return sendNotFound(res);
  res.json(task);
}

export async function create(req, res) {
  // req.body is undefined when the request has no JSON body.
  const { title } = req.body ?? {};
  if (!isValidTitle(title)) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const task = await tasksService.createTask({ title: title.trim() });
  res.status(201).json(task);
}

// Changes only the fields that are sent.
export async function update(req, res) {
  const { title, done } = req.body ?? {};
  if (title !== undefined && !isValidTitle(title)) {
    return res.status(400).json({ error: 'Title cannot be empty' });
  }
  if (done !== undefined && typeof done !== 'boolean') {
    return res.status(400).json({ error: 'Done must be true or false' });
  }

  const task = await tasksService.updateTask(req.params.id, {
    title: title?.trim(),
    done,
  });
  if (!task) return sendNotFound(res);
  res.json(task);
}

export async function remove(req, res) {
  const deleted = await tasksService.deleteTask(req.params.id);
  if (!deleted) return sendNotFound(res);
  res.status(204).end();
}
