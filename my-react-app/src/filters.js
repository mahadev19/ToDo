import { Circle, CircleCheck, LayoutList } from 'lucide-react'

export const FILTERS = [
  {
    status: 'all',
    label: 'All',
    path: '/',
    Icon: LayoutList,
    matches: () => true,
  },
  {
    status: 'active',
    label: 'Active',
    path: '/?status=active',
    Icon: Circle,
    matches: (todo) => !todo.done,
  },
  {
    status: 'completed',
    label: 'Completed',
    path: '/?status=completed',
    Icon: CircleCheck,
    matches: (todo) => todo.done,
  },
]

export function getFilter(searchParams) {
  const status = searchParams.get('status')
  return FILTERS.find((filter) => filter.status === status) ?? FILTERS[0]
}
