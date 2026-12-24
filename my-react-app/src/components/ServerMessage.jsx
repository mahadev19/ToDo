import { useQuery } from '@tanstack/react-query'
import { getServerMessage } from '../api/server.js'

// Shows the message sent by the Node server in the `server` folder.
function ServerMessage() {
  const {
    data: message,
    isPending,
    isError,
  } = useQuery({ queryKey: ['server-message'], queryFn: getServerMessage })

  if (isPending) {
    return <p className="mb-6 text-neutral-600">Loading server message…</p>
  }

  if (isError) {
    return (
      <p role="alert" className="mb-6 text-red-700">
        Couldn't reach the Node server. Check that it is running.
      </p>
    )
  }

  return <p className="mb-6 border-l-4 border-marigold pl-3">{message}</p>
}

export default ServerMessage
