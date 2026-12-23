// The time keeps the date in local time, so it can't shift by a day.
export function formatDate(date) {
  return new Date(`${date}T00:00`).toLocaleDateString(undefined, {
    dateStyle: 'medium',
  })
}
