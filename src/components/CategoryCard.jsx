import { BackpackIcon, BookIcon, CalculatorIcon, ChevronRightIcon, LaptopIcon } from './Icons'

const icons = {
  books: BookIcon,
  electronics: LaptopIcon,
  calculators: CalculatorIcon,
  accessories: BackpackIcon,
}

export default function CategoryCard({ category, productCount, isActive, onSelect }) {
  const Icon = icons[category.icon]

  return (
    <button
      type="button"
      onClick={() => onSelect(category.id)}
      aria-pressed={isActive}
      className={[
        'group flex w-full flex-col overflow-hidden rounded-2xl border bg-white text-left transition-all duration-300',
        'hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200',
        isActive
          ? 'border-brand-500 ring-2 ring-brand-200'
          : 'border-slate-200 hover:border-brand-200',
      ].join(' ')}
    >
      <div className="relative h-36 w-full overflow-hidden bg-slate-100">
        <img
          src={category.image}
          alt={category.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 grid h-10 w-10 place-items-center rounded-xl bg-white/95 text-brand-700 shadow-sm">
          <Icon className="h-5 w-5" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-slate-900">{category.name}</h3>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
            {productCount} items
          </span>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">
          {category.description}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-colors duration-200 group-hover:text-brand-800">
          Browse {category.name.toLowerCase()}
          <ChevronRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </button>
  )
}
