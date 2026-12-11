import { Link } from 'react-router-dom'
import { categories } from '../data/products'
import { MailIcon, MapPinIcon, PhoneIcon, SwapIcon } from './Icons'

const currentYear = new Date().getFullYear()

const exploreLinks = [
  { label: 'Home', to: '/' },
  { label: 'About CampusSwap', to: '/about' },
  { label: 'How it works', to: '/#how-it-works' },
  { label: 'Contact us', to: '/contact' },
]

const supportLinks = [
  { label: 'Safety tips', to: '/about#safety' },
  { label: 'Frequently asked questions', to: '/about#faq' },
]

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-700 text-white">
                <SwapIcon className="h-5 w-5" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-slate-900">
                Campus<span className="text-brand-600">Swap</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              The student marketplace for second-hand textbooks, calculators, electronics
              and study accessories. Buy and sell safely on your own campus.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <a
                  href="mailto:hello@campuswap.bd"
                  className="inline-flex items-center gap-2 text-slate-600 transition-colors duration-200 hover:text-brand-700"
                >
                  <MailIcon className="h-4 w-4 text-slate-400" />
                  hello@campuswap.bd
                </a>
              </li>
              <li>
                <a
                  href="tel:+8801700000000"
                  className="inline-flex items-center gap-2 text-slate-600 transition-colors duration-200 hover:text-brand-700"
                >
                  <PhoneIcon className="h-4 w-4 text-slate-400" />
                  +880 1700 000000
                </a>
              </li>
              <li className="flex items-start gap-2 text-slate-600">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                Student Union Building, Dhaka University, Dhaka 1000
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">Browse</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/?category=${category.id}#featured`}
                    className="text-slate-500 transition-colors duration-200 hover:text-brand-700"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-500 transition-colors duration-200 hover:text-brand-700"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">Support</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {supportLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-500 transition-colors duration-200 hover:text-brand-700"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="text-slate-500 transition-colors duration-200 hover:text-brand-700"
                >
                  Post a new listing
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} CampusSwap. Built by students, for students.</p>
          <p>Student project demo &middot; Product photos from Unsplash and Wikimedia Commons.</p>
        </div>
      </div>
    </footer>
  )
}
