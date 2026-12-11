import { Link } from 'react-router-dom'
import { ArrowRightIcon, SwapIcon } from '../components/Icons'

export default function NotFound() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-700">
          <SwapIcon className="h-8 w-8" />
        </span>
        <p className="mt-6 text-sm font-bold uppercase tracking-wide text-brand-700">
          Error 404
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900">
          This page has already been sold
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          The page you were looking for does not exist. Head back home to keep browsing
          the latest listings.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700"
        >
          Back to home
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
