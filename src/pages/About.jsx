import { Link } from 'react-router-dom'
import CtaBand from '../components/CtaBand'
import SectionHeading from '../components/SectionHeading'
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  ShieldIcon,
  SparkIcon,
  UsersIcon,
} from '../components/Icons'

const values = [
  {
    icon: UsersIcon,
    title: 'Students first',
    description:
      'Every decision starts with one question: does this help a student buy the right gear for less?',
  },
  {
    icon: ShieldIcon,
    title: 'Trust by default',
    description:
      'Verified student accounts, clear condition labels and reports that a real team reads.',
  },
  {
    icon: SparkIcon,
    title: 'Simple by design',
    description:
      'No complicated listing forms, no fees and no endless settings. Just list, meet and swap.',
  },
]

const safetyTips = [
  'Always meet in an open, well-lit place on campus, such as the library hall or the canteen.',
  'Check the physical condition of the item together before you pay for it.',
  'Test electronics in front of the seller, especially calculators and Arduino boards.',
  'Never share your bank PIN, bKash PIN or OTP with anyone, not even a CampusSwap moderator.',
  'Report a listing that looks like a scam so we can remove it the same day.',
]

const faqItems = [
  {
    question: 'Does CampusSwap take a commission from sellers?',
    answer:
      'No. Listing an item is free and selling it costs nothing. We keep the platform simple for students.',
  },
  {
    question: 'How do I know the seller is a real student?',
    answer:
      'Members sign up with a student email address, and moderators review reported listings and unusual behaviour.',
  },
  {
    question: 'Can I buy or sell outside my campus?',
    answer:
      'CampusSwap is designed for campus pickup. Sellers can list a pickup point, and both sides agree on it in chat.',
  },
  {
    question: 'What happens if an item is not as described?',
    answer:
      'Report the listing within 24 hours with a photo. A moderator contacts both students and helps sort it out.',
  },
  {
    question: 'Can I list stationery or hostel furniture?',
    answer:
      'Yes, anything a student would reasonably want to pass on to a junior belongs on the marketplace.',
  },
]

export default function About() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <span className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-700 ring-1 ring-brand-200">
              About us
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              A marketplace made by students who ran out of shelf space
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              CampusSwap started in a Dhaka University hostel room in 2023. Two friends
              were about to buy the same second-hand textbook, and realised that dozens
              of students in the same building were doing the same thing. So we built
              the place we wished existed.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Today students from more than 40 campuses use CampusSwap to clear their old
              gear, fund a new semester and help the student behind them in the queue.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700"
            >
              Talk to the team
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70">
            <img
              src="/images/students-2.jpg"
              alt="Students discussing a project on campus"
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>
        </div>
      </section>

      <section id="story" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our story"
            title="From one hostel room to forty campuses"
            description="The idea was simple, and it still is: a student should be able to find a used textbook, a working calculator or a spare Arduino kit without paying new-student prices."
          />

          <dl className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: '12,000+', label: 'Registered students' },
              { value: '8,500+', label: 'Items listed' },
              { value: '40+', label: 'Partner campuses' },
              { value: '৳2 Cr', label: 'Saved by students' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 text-center"
              >
                <dt className="text-3xl font-extrabold text-brand-700">{stat.value}</dt>
                <dd className="mt-2 text-sm font-medium text-slate-500">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="values" className="scroll-mt-24 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What we value"
            title="Three promises we keep"
            description="Everything we build goes back to these three promises."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="safety" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Safety first"
              title="Five rules for a safe swap"
              description="Most campus transactions are simple and safe when everyone follows the same small set of rules."
            />
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-brand-100 bg-brand-50 p-5">
              <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
              <p className="text-sm leading-relaxed text-brand-900">
                If a deal feels off, walk away. No good textbook is worth a safety risk,
                and moderators are always happy to help.
              </p>
            </div>
          </div>

          <ul className="space-y-3">
            {safetyTips.map((tip) => (
              <li
                key={tip}
                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-5"
              >
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm leading-relaxed text-slate-600">{tip}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions students ask us"
            description="If your question is not here, send us a message from the contact page."
          />

          <div className="mt-10 space-y-3">
            {faqItems.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-slate-200 bg-white px-6 py-5 transition-colors duration-200 open:border-brand-200 open:bg-brand-50/30"
              >
                <summary className="cursor-pointer list-none text-base font-bold text-slate-900 marker:hidden">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
