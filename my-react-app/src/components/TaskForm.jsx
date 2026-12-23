import { useId } from 'react'
import { useForm } from 'react-hook-form'
import { PiCheckBold, PiPlusBold } from 'react-icons/pi'
import { INPUT_STYLE } from '../styles.js'

const PRIORITIES = ['Low', 'Medium', 'High']
const DEFAULT_PRIORITY = 'Medium'
const MAX_TITLE_LENGTH = 100

// Both rules ignore spaces at the ends, because the title is saved trimmed.
const TITLE_RULES = {
  required: (title) => title.trim() !== '' || 'Please type a title',
  maxLength: (title) =>
    title.trim().length <= MAX_TITLE_LENGTH ||
    `Keep it under ${MAX_TITLE_LENGTH} characters`,
}

// Adds a new task, or edits an existing one when `todo` is given.
// onSubmit gets the fields and a function to call once they are saved.
function TaskForm({ todo, onSubmit, onCancel, saving }) {
  const errorId = useId()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: todo?.title ?? '',
      dueDate: todo?.dueDate ?? '',
      priority: todo?.priority ?? DEFAULT_PRIORITY,
    },
  })

  function submitFields({ title, dueDate, priority }) {
    if (saving) return
    onSubmit({ title: title.trim(), dueDate, priority }, () => reset())
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') onCancel?.()
  }

  return (
    <form
      className="@container flex flex-col gap-3"
      onSubmit={handleSubmit(submitFields)}
      onKeyDown={handleKeyDown}
    >
      <div className="flex flex-col gap-1">
        <input
          type="text"
          {...register('title', { validate: TITLE_RULES })}
          placeholder="What needs to be done?"
          aria-label={todo ? 'Task title' : 'New task'}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? errorId : undefined}
          autoFocus={Boolean(todo)}
          className={INPUT_STYLE}
        />
        {errors.title && (
          <p id={errorId} role="alert" className="text-sm text-red-700">
            {errors.title.message}
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex min-w-36 flex-1 flex-col gap-1 text-sm font-medium">
          Due date (optional)
          <input
            type="date"
            {...register('dueDate')}
            className={`${INPUT_STYLE} text-base font-normal`}
          />
        </label>
        <label className="flex min-w-28 flex-1 flex-col gap-1 text-sm font-medium">
          Priority
          <select
            {...register('priority')}
            className={`${INPUT_STYLE} text-base font-normal`}
          >
            {PRIORITIES.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <div className="flex grow gap-2 @md:grow-0">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-11 grow cursor-pointer items-center justify-center gap-2 bg-black px-6 font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            {todo ? (
              <PiCheckBold aria-hidden="true" />
            ) : (
              <PiPlusBold aria-hidden="true" />
            )}
            {todo ? 'Save' : 'Add'}
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="h-11 cursor-pointer border border-neutral-500 px-4 font-medium hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  )
}

export default TaskForm
