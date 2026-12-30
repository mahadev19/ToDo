import { useMutation } from '@tanstack/react-query'
import { LogIn } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router'
import { loginUser } from '../api/auth.js'
import AuthForm from '../components/AuthForm.jsx'
import FormField from '../components/FormField.jsx'
import { LINK_STYLE } from '../styles.js'

// Calls onLogin with { user, token } once the server accepts the password.
function LoginPage({ onLogin }) {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      onLogin(data)
      navigate('/')
    },
  })

  return (
    <div className="mx-auto max-w-sm">
      <AuthForm
        title="Log in"
        icon={LogIn}
        onSubmit={handleSubmit((fields) => mutation.mutate(fields))}
        error={mutation.error}
        saving={mutation.isPending}
      >
        <FormField
          label="Email"
          type="email"
          autoComplete="email"
          error={errors.email}
          {...register('email', { required: 'Email is required' })}
        />
        <FormField
          label="Password"
          type="password"
          autoComplete="current-password"
          error={errors.password}
          {...register('password', { required: 'Password is required' })}
        />
      </AuthForm>
      <p className="mt-6">
        New here?{' '}
        <Link to="/signup" className={LINK_STYLE}>
          Create an account
        </Link>
      </p>
    </div>
  )
}

export default LoginPage
