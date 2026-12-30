import { Circle, CircleCheck, RotateCw } from 'lucide-react'
import { formatDate } from '../formatDate.js'
import FlipCard from './FlipCard.jsx'

function FlipHint({ children }) {
  return (
    <p className="mt-auto flex items-center gap-2 text-sm">
      <RotateCw className="size-4" />
      {children}
    </p>
  )
}

// A card with the task's title on the front and its details on the back.
// Click it, drag it, or press Enter to flip it.
function TaskCard({ task }) {
  const status = task.done ? 'Completed' : 'Active'
  const StatusIcon = task.done ? CircleCheck : Circle
  const details = [
    ['Status', status],
    ['Priority', task.priority || 'Not set'],
    ['Due date', task.dueDate ? formatDate(task.dueDate) : 'Not set'],
    ['Task id', task.id],
  ]

  return (
    <>
      {/* Screen readers skip what's inside the card, so they get this instead. */}
      <div className="sr-only">
        <h1>{task.title}</h1>
        <dl>
          {details.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <FlipCard
        width={400}
        height={300}
        radius={14}
        background="#171717"
        color="#ffffff"
        shadowOpacity={0.3}
        ariaLabel="Flip the task card"
        className="focus-visible:outline-2! focus-visible:outline-black!"
        front={
          <div className="flex h-full flex-col bg-marigold p-6 text-neutral-900">
            <p className="flex items-center gap-2 font-medium">
              <StatusIcon className="size-6" />
              {status}
            </p>
            <p className="mt-4 line-clamp-5 text-2xl font-bold wrap-anywhere">
              {task.title}
            </p>
            <FlipHint>Flip for details</FlipHint>
          </div>
        }
        back={
          <div className="flex h-full flex-col p-6">
            <div className="border-t-2 border-marigold">
              {details.map(([label, value]) => (
                <p key={label} className="flex border-b border-neutral-700 py-2.5">
                  <span className="w-24 shrink-0 text-neutral-400">{label}</span>
                  <span className="min-w-0 wrap-anywhere">{value}</span>
                </p>
              ))}
            </div>
            <FlipHint>Flip back</FlipHint>
          </div>
        }
      />
    </>
  )
}

export default TaskCard
