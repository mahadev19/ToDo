import { LogOut } from 'lucide-react'
import { Link } from 'react-router'
import Icon from './Icon.jsx'

const CONTROL_STYLE =
  'inline-flex h-10 cursor-pointer items-center gap-2 font-medium whitespace-nowrap hover:underline focus-visible:outline-2 focus-visible:outline-black'

// Shows "Hi, name" with a log out button, or links to log in and sign up.
function AccountMenu({ user, onLogout }) {
  if (!user) {
    return (
      <div className="flex items-center gap-4">
        <Link to="/login" className={CONTROL_STYLE}>
          Log in
        </Link>
        <Link to="/signup" className={CONTROL_STYLE}>
          Sign up
        </Link>
      </div>
    )
  }

  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="max-w-32 truncate sm:max-w-20 lg:max-w-40" title={user.email}>
        Hi, {user.name}
      </span>
      <button type="button" onClick={onLogout} className={CONTROL_STYLE}>
        <Icon as={LogOut} className="size-5 sm:hidden lg:inline-grid" />
        Log out
      </button>
    </div>
  )
}

export default AccountMenu
