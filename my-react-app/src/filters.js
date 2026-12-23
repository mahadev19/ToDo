import { PiCheckCircle, PiCircle, PiListBullets } from 'react-icons/pi'

export const FILTERS = [
  {
    status: 'all',
    label: 'All',
    path: '/',
    Icon: PiListBullets,
    matches: () => true,
  },
  {
    status: 'active',
    label: 'Active',
    path: '/?status=active',
    Icon: PiCircle,
    matches: (todo) => !todo.done,
  },
  {
    status: 'completed',
    label: 'Completed',
    path: '/?status=completed',
    Icon: PiCheckCircle,
    matches: (todo) => todo.done,
  },
]

export function getFilter(searchParams) {
  const status = searchParams.get('status')
  return FILTERS.find((filter) => filter.status === status) ?? FILTERS[0]
}
