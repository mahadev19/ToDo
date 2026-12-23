import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import {
  PiCalendarBlank,
  PiFlagFill,
  PiPencilSimple,
  PiTrash,
} from 'react-icons/pi'
import { Link } from 'react-router'
import { formatDate } from '../formatDate.js'
import TaskForm from './TaskForm.jsx'

const PRIORITY_STYLES = {
  Low: 'text-neutral-600',
  Medium: 'text-orange-700',
  High: 'text-red-700',
}

function TaskItem({ todo, onToggle, onEdit, onDelete, saving }) {
  const [editing, setEditing] = useState(false)
  const editButton = useRef(null)

  function closeForm() {
    // Show the edit button again first, so keyboard focus can return to it.
    flushSync(() => setEditing(false))
    editButton.current?.focus()
  }

  function saveEdit(fields) {
    onEdit(todo.id, fields, closeForm)
  }

  if (editing) {
    return (
      <li className="border-b border-neutral-300 py-4">
        <TaskForm
          todo={todo}
          onSubmit={saveEdit}
          onCancel={closeForm}
          saving={saving}
        />
      </li>
    )
  }

  return (
    <li className="flex items-start gap-3 border-b border-neutral-300 py-3">
      <input
        type="checkbox"
        checked={todo.done}
        aria-label={`Mark ${todo.title} as done`}
        onChange={() => onToggle(todo)}
        className="size-6 shrink-0 sm:mt-0.5 sm:size-5 cursor-pointer accent-black"
      />
      <div className="min-w-0 flex-1">
        <Link
          to={`/tasks/${todo.id}`}
          className={`wrap-anywhere hover:underline ${
            todo.done ? 'text-neutral-500 line-through' : 'font-medium'
          }`}
        >
          {todo.title}
        </Link>
        {(todo.priority || todo.dueDate) && (
          <div className="mt-1 flex flex-wrap gap-x-4 text-sm">
            {todo.priority && (
              <span
                className={`inline-flex items-center gap-1 ${PRIORITY_STYLES[todo.priority]}`}
              >
                <PiFlagFill aria-hidden="true" />
                {todo.priority}
              </span>
            )}
            {todo.dueDate && (
              <span className="inline-flex items-center gap-1 text-neutral-600">
                <PiCalendarBlank aria-hidden="true" />
                Due {formatDate(todo.dueDate)}
              </span>
            )}
          </div>
        )}
      </div>
      <button
        ref={editButton}
        type="button"
        title="Edit"
        aria-label={`Edit ${todo.title}`}
        onClick={() => setEditing(true)}
        className="-my-2 cursor-pointer p-3 sm:-my-1 sm:p-2 text-neutral-600 hover:text-black focus-visible:outline-2 focus-visible:outline-black"
      >
        <PiPencilSimple className="size-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        title="Delete"
        aria-label={`Delete ${todo.title}`}
        onClick={() => onDelete(todo.id)}
        className="-my-2 cursor-pointer p-3 sm:-my-1 sm:p-2 text-neutral-600 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-black"
      >
        <PiTrash className="size-5" aria-hidden="true" />
      </button>
    </li>
  )
}

export default TaskItem
