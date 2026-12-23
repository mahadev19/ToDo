import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { PiMagnifyingGlass, PiPlusBold, PiXBold } from 'react-icons/pi'
import { useSearchParams } from 'react-router'
import { createTask, deleteTask, getTasks, updateTask } from '../api/tasks.js'
import TaskForm from '../components/TaskForm.jsx'
import TaskItem from '../components/TaskItem.jsx'
import { getFilter } from '../filters.js'
import { INPUT_STYLE } from '../styles.js'

function TasksPage() {
  const [searchParams] = useSearchParams()
  const filter = getFilter(searchParams)
  const [formOpen, setFormOpen] = useState(false)
  const formSection = useRef(null)
  const [search, setSearch] = useState('')

  const queryClient = useQueryClient()
  const {
    data: todos = [],
    isPending,
    isError,
  } = useQuery({ queryKey: ['tasks'], queryFn: getTasks })

  // Returning the promise keeps a mutation pending until the list is fresh.
  const onSuccess = () => queryClient.invalidateQueries({ queryKey: ['tasks'] })

  const addMutation = useMutation({
    mutationFn: ({ title, ...details }) => createTask(title, details),
    onSuccess,
  })
  const updateMutation = useMutation({
    mutationFn: ({ id, changes }) => updateTask(id, changes),
    onSuccess,
  })
  const deleteMutation = useMutation({ mutationFn: deleteTask, onSuccess })

  const saveFailed =
    addMutation.isError || updateMutation.isError || deleteMutation.isError

  function addTodo(fields, onSaved) {
    addMutation.mutate(fields, { onSuccess: onSaved })
  }

  function editTodo(id, changes, onSaved) {
    updateMutation.mutate({ id, changes }, { onSuccess: onSaved })
  }

  function toggleTodo(todo) {
    updateMutation.mutate({ id: todo.id, changes: { done: !todo.done } })
  }

  // Only phones and tablets have this button; laptops always show the form.
  function toggleForm() {
    flushSync(() => setFormOpen(!formOpen))
    if (!formOpen) formSection.current.querySelector('input').focus()
  }

  const query = search.trim().toLowerCase()
  const visibleTodos = todos
    .filter(filter.matches)
    .filter((todo) => todo.title.toLowerCase().includes(query))
  const remaining = todos.filter((todo) => !todo.done).length

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">
            {filter.label} tasks
          </h1>
          {!isPending && !isError && (
            <p className="text-neutral-600">
              {remaining} {remaining === 1 ? 'task' : 'tasks'} left
            </p>
          )}
        </div>
        <button
          type="button"
          aria-expanded={formOpen}
          aria-controls="new-task"
          onClick={toggleForm}
          className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 bg-black px-4 font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black lg:hidden"
        >
          {formOpen ? (
            <PiXBold aria-hidden="true" />
          ) : (
            <PiPlusBold aria-hidden="true" />
          )}
          {formOpen ? 'Close' : 'New task'}
        </button>
      </div>

      {saveFailed && (
        <p role="alert" className="mt-4 text-red-700">
          Couldn't save your change. Check that the API is running, then try
          again.
        </p>
      )}

      <div className="mt-6 lg:grid lg:grid-cols-[18rem_1fr] lg:items-start lg:gap-12">
        <section
          id="new-task"
          ref={formSection}
          aria-labelledby="new-task-heading"
          className={`mb-8 border-t-2 border-black pt-4 lg:sticky lg:top-24 lg:mb-0 lg:block ${
            formOpen ? '' : 'hidden'
          }`}
        >
          <h2 id="new-task-heading" className="mb-3 text-lg font-bold">
            Add a task
          </h2>
          <TaskForm onSubmit={addTodo} saving={addMutation.isPending} />
        </section>

        <section aria-label={`${filter.label} tasks`} className="min-w-0">
          <div className="relative">
            <PiMagnifyingGlass
              className="pointer-events-none absolute top-3 left-3 size-5 text-neutral-600"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search tasks"
              aria-label="Search tasks"
              className={`${INPUT_STYLE} w-full pl-10`}
            />
          </div>

          {isPending ? (
            <p className="py-6 text-neutral-600">Loading tasks…</p>
          ) : isError ? (
            <p role="alert" className="py-6 text-red-700">
              Couldn't load tasks. Start the API with "npm run api", then
              refresh.
            </p>
          ) : visibleTodos.length === 0 ? (
            <p className="py-6 text-neutral-600 wrap-anywhere">
              {query
                ? `No tasks match "${search.trim()}".`
                : 'No tasks to show.'}
            </p>
          ) : (
            <ul className="mt-2">
              {visibleTodos.map((todo) => (
                <TaskItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onEdit={editTodo}
                  onDelete={deleteMutation.mutate}
                  saving={updateMutation.isPending}
                />
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  )
}

export default TasksPage
