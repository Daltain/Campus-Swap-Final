import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CheckIcon, ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from '../components/Icons'

const topics = [
  'I want to buy an item',
  'I want to sell an item',
  'Listing help',
  'Safety concern or report',
  'Something else',
]

const contactCards = [
  {
    icon: MailIcon,
    title: 'Email us',
    value: 'hello@campuswap.bd',
    note: 'We reply within one working day.',
    href: 'mailto:hello@campuswap.bd',
  },
  {
    icon: PhoneIcon,
    title: 'Call the helpline',
    value: '+880 1700 000000',
    note: 'Saturday to Thursday, 10am to 8pm.',
    href: 'tel:+8801700000000',
  },
  {
    icon: MapPinIcon,
    title: 'Campus desk',
    value: 'Student Union Building, Dhaka University',
    note: 'Open on exam days, 9am to 6pm.',
    href: null,
  },
]

export default function Contact() {
  const [searchParams] = useSearchParams()
  const itemFromUrl = searchParams.get('item')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState(itemFromUrl ? topics[0] : topics[4])
  const [message, setMessage] = useState(
    itemFromUrl
      ? `Hi, I am interested in "${itemFromUrl}". Is it still available?`
      : '',
  )
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  function validateForm() {
    const nextErrors = {}

    if (name.trim() === '') {
      nextErrors.name = 'Please enter your name.'
    }

    if (email.trim() === '') {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (message.trim() === '') {
      nextErrors.message = 'Please write a short message.'
    } else if (message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.'
    }

    return nextErrors
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validateForm()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setIsSubmitted(true)
    }
  }

  function handleReset() {
    setName('')
    setEmail('')
    setMessage('')
    setErrors({})
    setIsSubmitted(false)
  }

  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-700 ring-1 ring-brand-200">
            Contact us
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            We are here to help
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-600">
            Question about a listing, a safety concern, or want to sell your gear? Send
            a message and the CampusSwap team will get back to you.
          </p>
        </div>
      </section>

      <section className="bg-white pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {contactCards.map((card) => {
              const Icon = card.icon
              const content = (
                <>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-colors duration-200 group-hover:bg-brand-600 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h2 className="mt-5 text-sm font-bold uppercase tracking-wide text-slate-500">
                    {card.title}
                  </h2>
                  <p className="mt-2 text-lg font-bold text-slate-900">{card.value}</p>
                  <p className="mt-1 text-sm text-slate-500">{card.note}</p>
                </>
              )

              return card.href ? (
                <a
                  key={card.title}
                  href={card.href}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-slate-200/70"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={card.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-slate-200/70"
                >
                  {content}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-3 lg:gap-16 lg:px-8">
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Send us a message
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                All fields are required unless stated otherwise.
              </p>

              {isSubmitted ? (
                <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald-600 text-white">
                    <CheckIcon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-emerald-900">
                    Thanks, {name.trim() || 'friend'}! Your message is ready to send.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-800">
                    This is a front-end student project, so the form validates your details
                    on this page only and does not send anything to a server yet.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-emerald-800"
                  >
                    Write another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-semibold text-slate-700"
                      >
                        Your name
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="e.g. Arif Hossain"
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-semibold text-slate-700"
                      >
                        Student email
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@university.edu.bd"
                        className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="topic" className="block text-sm font-semibold text-slate-700">
                      What is your message about?
                    </label>
                    <select
                      id="topic"
                      value={topic}
                      onChange={(event) => setTopic(event.target.value)}
                      className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                    >
                      {topics.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-slate-700">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows="5"
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      placeholder="Tell us what you need help with..."
                      className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 sm:w-auto"
                  >
                    Send message
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">Before you write</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Most questions are answered in our help section. It is the fastest way to
                get an answer.
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    to="/about#faq"
                    className="font-semibold text-brand-700 transition-colors duration-200 hover:text-brand-800"
                  >
                    Frequently asked questions
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about#safety"
                    className="font-semibold text-brand-700 transition-colors duration-200 hover:text-brand-800"
                  >
                    Safety tips for campus swaps
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#how-it-works"
                    className="font-semibold text-brand-700 transition-colors duration-200 hover:text-brand-800"
                  >
                    How CampusSwap works
                  </Link>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-brand-100 bg-brand-50 p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-brand-700">
                <ClockIcon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 text-lg font-bold text-brand-900">Support hours</h2>
              <p className="mt-2 text-sm leading-relaxed text-brand-800">
                Saturday to Thursday, 10:00am to 8:00pm. Friday is reserved for campus
                meet-ups. Messages sent outside support hours are answered the next
                working day.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
