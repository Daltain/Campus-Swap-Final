import { Link } from 'react-router-dom'
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  SearchIcon,
  ShieldIcon,
  StarIcon,
} from './Icons'

export default function Hero({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  activeCategory,
  onCategoryChange,
  categories,
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-slate-50">
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-brand-200/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-40 h-80 w-80 rounded-full bg-accent-300/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-brand-700 ring-1 ring-brand-200 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-brand-500" />
            Trusted by 12,000+ students across Bangladesh
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Buy and sell used study gear
            <span className="text-brand-600"> on your campus</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Textbooks, calculators, Arduino kits and study accessories from students
            you already share a campus with. Find second-hand essentials for a fair
            price and give old gear a second life.
          </p>

          <form onSubmit={onSearchSubmit} className="mt-8 max-w-xl">
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg shadow-slate-200/60 sm:flex-row sm:items-center">
              <div className="flex flex-1 items-center gap-3 px-3">
                <SearchIcon className="h-5 w-5 shrink-0 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => onSearchChange(event.target.value)}
                  placeholder="Search textbooks, calculators, Arduino kits..."
                  aria-label="Search listings"
                  className="w-full bg-transparent py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-brand-700"
              >
                Search
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Popular:
            </span>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onCategoryChange(category.id)}
                className={[
                  'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200',
                  activeCategory === category.id
                    ? 'bg-brand-600 text-white'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-brand-50 hover:text-brand-700',
                ].join(' ')}
              >
                {category.name}
              </button>
            ))}
          </div>

          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-slate-200 pt-6">
            {[
              { value: '12,000+', label: 'Student members' },
              { value: '8,500+', label: 'Active listings' },
              { value: '40+', label: 'Partner campuses' },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="text-2xl font-extrabold text-slate-900">{stat.value}</dt>
                <dd className="mt-1 text-xs font-medium text-slate-500">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-300/50">
            <img
              src="/images/students-1.jpg"
              alt="Students studying together on campus"
              className="h-64 w-full object-cover sm:h-80 lg:h-[26rem]"
            />
          </div>

          <div className="absolute -bottom-6 -left-4 w-60 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-300/60 sm:-left-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                <StarIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">Top rated</p>
                <p className="text-xs text-slate-500">4.9 / 5 from 2,400 students</p>
              </div>
            </div>
          </div>

          <div className="absolute -right-3 -top-4 w-56 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-300/60 sm:-right-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-brand-700">
              <ShieldIcon className="h-4 w-4" />
              Verified sellers
            </div>
            <p className="mt-2 text-sm font-bold text-slate-900">Casio fx-991EX</p>
            <p className="text-xs text-slate-500">৳1,850 &middot; Like new</p>
          </div>

          <div className="absolute bottom-6 right-4 hidden items-center gap-2 rounded-xl bg-slate-900/90 px-3 py-2 text-xs font-medium text-white sm:flex">
            <ClockIcon className="h-4 w-4 text-brand-300" />
            Listed 12 minutes ago
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <ul className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-3">
          {[
            'Meet on campus, no advance payment needed',
            'Every listing checked by a student moderator',
            'Free to list, free to buy, no hidden fees',
          ].map((point) => (
            <li key={point} className="flex items-start gap-3 text-sm font-medium text-slate-600">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-14 text-center sm:px-6 lg:px-8">
        <Link
          to="/about"
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-colors duration-200 hover:text-brand-800"
        >
          Why students choose CampusSwap
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
