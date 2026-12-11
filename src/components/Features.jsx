import {
  ClockIcon, ShieldIcon, SparkIcon, TagIcon, UsersIcon, MapPinIcon } from './Icons'

const benefits = [
  {
    icon: TagIcon,
    title: 'Save up to 70%',
    description: 'A second-hand textbook costs a fraction of the new price, and sellers are happy to negotiate.',
  },
  {
    icon: ShieldIcon,
    title: 'Verified student sellers',
    description: 'Every member signs in with a student email, so you always know who you are dealing with.',
  },
  {
    icon: MapPinIcon,
    title: 'Campus pickup only',
    description: 'No shipping, no waiting. Collect your item from a hostel gate, canteen or library in minutes.',
  },
  {
    icon: UsersIcon,
    title: 'Student moderated',
    description: 'A small student team reviews reported listings so the marketplace stays trustworthy.',
  },
  {
    icon: ClockIcon,
    title: 'Fresh listings daily',
    description: 'Students clear their shelf before the next semester starts, so new items appear every day.',
  },
  {
    icon: SparkIcon,
    title: 'Give gear a second life',
    description: 'Your old calculator still helps the next student, and you get a little back in your pocket.',
  },
]

export default function Features() {
  return (
    <section id="features" className="scroll-mt-24 bg-slate-900 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-brand-500/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-300">
            Why CampusSwap
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Built for students, by students
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            CampusSwap started because every hostel room has a shelf full of books that
            nobody needs anymore, and every new semester starts with the same expensive
            shopping list.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <div
                key={benefit.title}
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:bg-white/10"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-500/15 text-brand-300 transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
