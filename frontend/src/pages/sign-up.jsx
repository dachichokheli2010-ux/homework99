import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { parseApiError } from '@/api/client'
import { AuthLayout } from '@/components/auth/auth-layout'
import { FormField } from '@/components/auth/form-field'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/auth-context'

export default function SignUpPage() {
  const { signUp, signIn } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ fullName: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setErrors({})
    try {
      await signUp(form)
      // log straight in after registering
      await signIn({ email: form.email, password: form.password })
      toast.success('Account created')
      navigate('/', { replace: true })
    } catch (err) {
      const { message, fieldErrors } = parseApiError(err)
      setErrors(fieldErrors)
      toast.error(message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Join the feed"
      description="Create an account to post, react and comment."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/sign-in" className="font-semibold text-primary underline-offset-4 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="grid gap-5">
        <FormField id="fullName" label="Full name" autoComplete="name" required
          value={form.fullName} onChange={onChange} error={errors.fullName} />
        <FormField id="email" label="Email" type="email" autoComplete="email" required
          value={form.email} onChange={onChange} error={errors.email} />
        <FormField id="password" label="Password" type="password" autoComplete="new-password" required
          value={form.password} onChange={onChange} error={errors.password}
          hint="6–20 characters with an uppercase letter, a lowercase letter, a number and a symbol." />
        <Button type="submit" size="lg" disabled={submitting} className="mt-1 h-11 rounded-xl text-[15px] font-semibold">
          {submitting ? 'Creating account…' : 'Sign up'}
        </Button>
      </form>
    </AuthLayout>
  )
}
