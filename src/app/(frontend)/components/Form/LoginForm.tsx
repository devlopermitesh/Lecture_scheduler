'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { signIn } from 'next-auth/react'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(5, 'Password must be at least 5 characters'),
})

type LoginFormValues = z.infer<typeof loginSchema>

export default function LoginForm() {
  const router = useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  async function onSubmit(values: LoginFormValues) {
    try {
      const response = await signIn('credentials', {
        email: values.email,
        password: values.password,
        redirect: false,
      })
      if (response?.error) {
        console.log('Error:', response.error)
        toast.error(`Login failed: ${response.error}`, {
          duration: 3000,
          style: {
            backgroundColor: 'red',
            color: 'white',
            borderRadius: '8px',
          },
        })
      } else if (response?.ok) {
        // Success case
        toast.success('Login successful!', {
          duration: 3000,
          style: {
            backgroundColor: 'green',
            color: 'white',
            borderRadius: '8px',
          },
        })
        router.push('/dashboard')
      } else {
        toast.error('Something went wrong! Please try again.', {
          duration: 3000,
          style: {
            backgroundColor: 'red',
            color: 'white',
            borderRadius: '8px',
          },
        })
      }
    } catch (error) {
      console.log('Error:', error)
      toast.error('An unexpected error occurred. Please try again.', {
        duration: 3000,
        style: {
          backgroundColor: 'red',
          color: 'white',
          borderRadius: '8px',
        },
      })
    }
  }

  return (
    <div className="flex flex-1 items-center justify-center bg-white px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border bg-white p-8 shadow-md">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900">Welcome Back</h2>
          <p className="mt-2 text-sm text-slate-500">Sign in to continue to Lecture Scheduler.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-slate-900">
              Email Address
            </label>
            <Input id="email" placeholder="hello@example.com" {...register('email')} />
            {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-slate-900">
              Password
            </label>
            <Input id="password" type="password" placeholder="********" {...register('password')} />
            {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
          </div>

          <Button type="submit" className="w-full py-5" disabled={isSubmitting}>
            Sign In
          </Button>
        </form>
      </div>
    </div>
  )
}
