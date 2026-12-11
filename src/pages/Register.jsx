import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { SwapIcon } from '../components/Icons'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [studentId, setStudentId] = useState('')
  const [department, setDepartment] = useState('')
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const { register } = useAuth()

  function validateForm() {
    const next = {}
    if (!name.trim()) next.name = 'Please enter your name.'
    if (!email.trim()) next.email = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email address.'
    if (!password) next.password = 'Please enter a password.'
    else if (password.length < 6) next.password = 'Password must be at least 6 characters.'
    if (!studentId.trim()) next.studentId = 'Please enter your student ID.'
    if (!department.trim()) next.department = 'Please enter your department.'
    return next
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateForm()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setIsSubmitting(true)
    try {
      await register({ name, email, password, studentId, department })
      navigate('/')
    } catch (error) {
      setErrors({ submit: error.response?.data?.message || 'Registration failed. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="bg-gradient-to-b from-brand-50 to-white py-16 sm:py-20">
      <div className="mx-auto max-w-md px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-700 ring-1 ring-brand-200 mx-auto mb-8 max-w-xs">
          <SwapIcon className="h-4 w-4" />
          Join CampusSwap
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Create your account
        </h1>
        <p className="mt-5 text-base leading-relaxed text-slate-600">
          Sign up with your student email to buy and sell on CampusSwap.
        </p>

        {errors.submit && (
          <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            {errors.submit}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-10 space-y-5" noValidate>
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-slate-700">
              Full name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Arif Hossain"
              className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm text-slate-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${errors.name ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 bg-white'}`}
            />
            {errors.name && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.name}</p>}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700">
                Student email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@university.edu.bd"
                className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm text-slate-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${errors.email ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 bg-white'}`}
              />
              {errors.email && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="studentId" className="block text-sm font-semibold text-slate-700">
                Student ID
              </label>
              <input
                id="studentId"
                type="text"
                value={studentId}
                onChange={(event) => setStudentId(event.target.value)}
                placeholder="e.g. S001"
                className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm text-slate-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${errors.studentId ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 bg-white'}`}
              />
              {errors.studentId && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.studentId}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="department" className="block text-sm font-semibold text-slate-700">
              Department
            </label>
            <input
              id="department"
              type="text"
              value={department}
              onChange={(event) => setDepartment(event.target.value)}
              placeholder="e.g. Computer Science"
              className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm text-slate-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${errors.department ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 bg-white'}`}
            />
            {errors.department && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.department}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-slate-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm text-slate-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 ${errors.password ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 bg-white'}`}
            />
            {errors.password && <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-700 transition-colors duration-200 hover:text-brand-800">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  )
}
