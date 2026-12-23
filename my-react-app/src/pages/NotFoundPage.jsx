import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-4">
        <Link
          to="/"
          className="font-medium underline decoration-marigold decoration-4 underline-offset-4 hover:decoration-black"
        >
          Go to the home page
        </Link>
      </p>
    </>
  )
}

export default NotFoundPage
