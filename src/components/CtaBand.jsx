import { Link } from 'react-router-dom'
import { ArrowRightIcon, SwapIcon } from './Icons'

export default function CtaBand() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 px-8 py-14 text-center shadow-xl shadow-brand-900/20 sm:px-16">
          <span className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <span className="pointer-events-none absolute -bottom-16 -right-6 h-56 w-56 rounded-full bg-accent-400/20 blur-3xl" />

          <div className="relative">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/15 text-white">
              <SwapIcon className="h-7 w-7" />
            </span>
            <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Your shelf has value. Give it to a junior.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-brand-50/90">
              Posting a listing is free and takes two minutes. You keep the money, the
              next student gets the gear they need, and nothing is wasted.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-brand-800 transition-transform duration-200 hover:-translate-y-0.5"
              >
                Post an item
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-white/10"
              >
                Learn more
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
