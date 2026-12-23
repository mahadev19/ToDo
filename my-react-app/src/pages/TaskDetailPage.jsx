import { useQuery } from '@tanstack/react-query'
import { PiArrowLeft } from 'react-icons/pi'
import { Link, useParams } from 'react-router'
import { getTask } from '../api/tasks.js'
import { formatDate } from '../formatDate.js'

function TaskDetailPage() {
  const { id } = useParams()
  const {
    data: task,
    isPending,
    error,
  } = useQuery({
    queryKey: ['tasks', id],
    queryFn: () => getTask(id),
    // Retrying won't help when the task doesn't exist.
    retry: (failures, error) => error.status !== 404 && failures < 3,
  })

  if (isPending) return <p className="text-neutral-600">Loading task…</p>

  if (error) {
    return (
      <p role="alert" className="text-red-700">
        {error.status === 404
          ? "This task doesn't exist."
          : "Couldn't load this task. Check that the API is running."}
      </p>
    )
  }

  const details = [
    ['Task id', task.id],
    ['Status', task.done ? 'Completed' : 'Active'],
    ['Priority', task.priority || 'Not set'],
    ['Due date', task.dueDate ? formatDate(task.dueDate) : 'Not set'],
  ]

  return (
    <>
      <Link
        to="/"
        className="mb-4 inline-flex min-h-11 items-center gap-2 text-neutral-600 hover:text-black hover:underline"
      >
        <PiArrowLeft aria-hidden="true" />
        All tasks
      </Link>
      <h1 className="text-2xl font-bold wrap-anywhere sm:text-3xl">{task.title}</h1>
      <dl className="mt-6 border-t-2 border-black">
        {details.map(([label, value]) => (
          <div key={label} className="flex border-b border-neutral-300 py-3">
            <dt className="w-32 text-neutral-600">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}

export default TaskDetailPage
