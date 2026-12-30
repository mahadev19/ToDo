import { SquareCheck } from 'lucide-react'
import { Link } from 'react-router'
import AccountMenu from './AccountMenu.jsx'
import Icon from './Icon.jsx'
import TaskLists from './TaskLists.jsx'

function Navbar({ user, onLogout }) {
  return (
    <header className="sticky top-0 z-10 bg-marigold">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 [--icon-fill:white] text-lg font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          <Icon as={SquareCheck} fills className="size-6" />
          Tasks
        </Link>

        {user && <TaskLists />}

        <AccountMenu user={user} onLogout={onLogout} />
      </div>
    </header>
  )
}

export default Navbar
