import { useMutation } from '@tanstack/react-query'
import { UserRoundPlus } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router'
import { registerUser } from '../api/auth.js'
import AuthForm from '../components/AuthForm.jsx'
import FormField from '../components/FormField.jsx'
import { LINK_STYLE } from '../styles.js'

function SignUpPage() {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  const mutation = useMutation({
    mutationFn: registerUser,
    onSuccess: () => navigate('/login'),
  })

  return (
    <div className="mx-auto max-w-sm">
      <AuthForm
        title="Sign up"
        icon={UserRoundPlus}
        onSubmit={handleSubmit((fields) => mutation.mutate(fields))}
        error={mutation.error}
        saving={mutation.isPending}
      >
        <FormField
          label="Name"
          type="text"
          autoComplete="name"
          error={errors.name}
          {...register('name', { required: 'Name is required' })}
        />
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
          autoComplete="new-password"
          error={errors.password}
          {...register('password', { required: 'Password is required' })}
        />
      </AuthForm>
      <p className="mt-6">
        Already have an account?{' '}
        <Link to="/login" className={LINK_STYLE}>
          Log in
        </Link>
      </p>
    </div>
  )
}

export default SignUpPage
