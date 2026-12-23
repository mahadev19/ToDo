import { useQuery } from '@tanstack/react-query'
import { PiListChecksBold } from 'react-icons/pi'
import { Link, useLocation, useSearchParams } from 'react-router'
import { getTasks } from '../api/tasks.js'
import { FILTERS, getFilter } from '../filters.js'

function Navbar() {
  const { data: todos } = useQuery({ queryKey: ['tasks'], queryFn: getTasks })
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  const current = pathname === '/' ? getFilter(searchParams) : null

  return (
    <header className="sticky top-0 z-10 bg-marigold">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-lg font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          <PiListChecksBold className="size-6" aria-hidden="true" />
          Tasks
        </Link>

        {/* A bar at the bottom of the screen on phones, part of the header on larger screens. */}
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
                  className="flex h-16 flex-col items-center justify-center gap-0.5 text-sm font-medium -outline-offset-4 focus-visible:outline-2 focus-visible:outline-current aria-[current=page]:bg-marigold sm:h-10 sm:flex-row sm:gap-2 sm:px-4 sm:text-base sm:hover:underline sm:aria-[current=page]:bg-black sm:aria-[current=page]:text-white"
                >
                  <filter.Icon
                    className="size-6 sm:size-5"
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap">
                    {filter.label}
                    {todos && ` (${todos.filter(filter.matches).length})`}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
