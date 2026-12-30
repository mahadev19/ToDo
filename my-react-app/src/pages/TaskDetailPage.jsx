import { useQuery } from '@tanstack/react-query'
import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { getTask } from '../api/tasks.js'
import Icon from '../components/Icon.jsx'
import TaskCard from '../components/TaskCard.jsx'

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

  return (
    <>
      <Link
        to="/"
        className="mb-4 inline-flex min-h-11 items-center gap-2 text-neutral-600 hover:text-black hover:underline"
      >
        <Icon as={ArrowLeft} motion="back" />
        All tasks
      </Link>
      <div className="pb-6">
        <TaskCard task={task} />
      </div>
    </>
  )
}

export default TaskDetailPage
