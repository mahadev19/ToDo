import Icon from './Icon.jsx'

// The layout shared by the sign up and log in pages: title, fields (children),
// the server's error in red, and the submit button.
function AuthForm({ title, icon, onSubmit, error, saving, children }) {
  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
      <form
        noValidate
        onSubmit={onSubmit}
        className="mt-6 flex flex-col gap-4 border-t-2 border-black pt-6"
      >
        {children}
        {error && (
          <p role="alert" className="text-red-700">
            {/* An error without a status never reached the server. */}
            {error.status
              ? error.message
              : "Couldn't reach the server. Check that it is running."}
          </p>
        )}
        <button
          type="submit"
          disabled={saving}
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 bg-black px-6 font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black disabled:opacity-60"
        >
          <Icon as={icon} />
          {saving ? 'Please wait…' : title}
        </button>
      </form>
    </>
  )
}

export default AuthForm
