import { useQuery } from '@tanstack/react-query'
import { Link, useLocation, useSearchParams } from 'react-router'
import { getTasks } from '../api/tasks.js'
import { FILTERS, getFilter } from '../filters.js'
import Icon from './Icon.jsx'

// A bar at the bottom of the screen on phones, part of the header on larger screens.
function TaskLists() {
  const { data: todos } = useQuery({ queryKey: ['tasks'], queryFn: getTasks })
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  const current = pathname === '/' ? getFilter(searchParams) : null

  return (
    <nav
      aria-label="Task lists"
      className="fixed inset-x-0 bottom-0 border-t-2 border-black bg-white sm:static sm:border-0 sm:bg-transparent"
    >
      <ul className="flex sm:gap-1">
        {FILTERS.map((filter) => (
          <li key={filter.status} className="flex-1 sm:flex-none">
            <Link
              to={filter.path}
              aria-current={filter === current ? 'page' : undefined}
              className="flex h-16 flex-col items-center justify-center gap-0.5 text-sm font-medium -outline-offset-4 focus-visible:outline-2 focus-visible:outline-current aria-[current=page]:bg-marigold aria-[current=page]:[--icon-fill:white] sm:h-10 sm:flex-row sm:gap-2 sm:px-2 lg:px-4 sm:text-base sm:[--icon-fill:white] sm:hover:underline sm:aria-[current=page]:[--icon-fill:var(--color-marigold)] sm:aria-[current=page]:bg-black sm:aria-[current=page]:text-white"
            >
              <Icon as={filter.Icon} fills className="size-6 sm:size-5" />
              <span className="whitespace-nowrap">
                {filter.label}
                {todos && ` (${todos.filter(filter.matches).length})`}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default TaskLists
