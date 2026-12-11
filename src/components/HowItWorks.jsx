import SectionHeading from './SectionHeading'

const steps = [
  {
    number: '01',
    title: 'Post your item',
    description:
      'Snap a photo, set a fair price and describe the condition in under two minutes. Your campus is added automatically.',
  },
  {
    number: '02',
    title: 'Meet and check',
    description:
      'Agree on a spot on campus, check the item together and confirm the condition before you exchange anything.',
  },
  {
    number: '03',
    title: 'Complete the swap',
    description:
      'Pay in cash or bKash, then hand over the item. No commission, no hidden platform fee, ever.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="Three simple steps to swap on campus"
          description="CampusSwap is built for short, safe transactions between people who can actually meet each other."
        />

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.number}
              className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-brand-50/40"
            >
              <span className="text-5xl font-extrabold text-brand-100">{step.number}</span>
              <h3 className="mt-3 text-lg font-bold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
              {index < steps.length - 1 && (
                <span className="absolute right-4 top-8 hidden text-2xl font-bold text-brand-300 md:block">
                  &rarr;
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
