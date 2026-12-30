import { useId } from 'react'
import { INPUT_STYLE } from '../styles.js'

// A labelled input with its error message. Extra props go to the input.
function FormField({ label, error, ...inputProps }) {
  const errorId = useId()

  return (
    <div className="flex flex-col gap-1">
      <label className="flex flex-col gap-1 text-sm font-medium">
        {label}
        <input
          {...inputProps}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${INPUT_STYLE} text-base font-normal`}
        />
      </label>
      {error && (
        <p id={errorId} role="alert" className="text-sm text-red-700">
          {error.message}
        </p>
      )}
    </div>
  )
}

export default FormField
