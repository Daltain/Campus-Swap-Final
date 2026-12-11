import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from './ProductCard'
import SectionHeading from './SectionHeading'
import { SearchIcon } from './Icons'
import { productService } from '../services/productService.js'

const sortOptions = [
  { value: 'created_at', label: 'Newest first' },
  { value: 'price-low', label: 'Price: low to high' },
  { value: 'price-high', label: 'Price: high to low' },
]

export default function FeaturedProducts({
  products: initialProducts,
  categories,
  searchQuery: initialSearchQuery,
  activeCategory: initialActiveCategory,
  onCategoryChange,
  onClearFilters,
}) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery || '')
  const [activeCategory, setActiveCategory] = useState(initialActiveCategory || 'all')
  const [sortBy, setSortBy] = useState('created_at')
  const [products, setProducts] = useState(initialProducts || [])
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const urlSearch = searchParams.get('search') || ''
    const urlCategory = searchParams.get('category') || 'all'
    const urlSort = searchParams.get('sort') || 'created_at'
    setSearchQuery(urlSearch)
    setActiveCategory(urlCategory)
    setSortBy(urlSort)
    fetchProducts()
  }, [])

  async function fetchProducts() {
    setLoading(true)
    try {
      const params = {}
      if (searchQuery) params.search = searchQuery
      if (activeCategory && activeCategory !== 'all') params.category = activeCategory
      if (sortBy) params.sort = sortBy
      params.page = 1
      params.limit = 50

      const result = await productService.getProducts(params)
      setProducts(result.products || [])
      setCount(result.pagination?.total || result.products?.length || 0)

      setSearchParams(
        {
          search: searchQuery || undefined,
          category: activeCategory === 'all' ? undefined : activeCategory,
          sort: sortBy,
        },
        { replace: true }
      )
    } catch (err) {
      console.error('Failed to fetch products:', err)
    } finally {
      setLoading(false)
    }
  }

  function handleSearchSubmit(event) {
    event.preventDefault()
    fetchProducts()
  }

  function handleSearchChange(value) {
    setSearchQuery(value)
  }

  function handleClearFilters() {
    setSearchQuery('')
    setActiveCategory('all')
    setSortBy('created_at')
    fetchProducts()
  }

  const searchText = searchQuery.trim().toLowerCase()
  const visibleProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === 'all' || product.categoryId === activeCategory || product.category === activeCategory
    const matchesSearch =
      searchText === '' ||
      product.name.toLowerCase().includes(searchText) ||
      product.description.toLowerCase().includes(searchText)
    return matchesCategory && matchesSearch
  })

  return (
    <section id="featured" className="scroll-mt-24 bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Fresh listings"
          title="Featured study gear from students"
          description="Real listings posted by verified students. Use the search box or the filters below to find exactly what your semester needs."
        />

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all')
                fetchProducts()
              }}
              className={[
                'rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200',
                activeCategory === 'all'
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-brand-50 hover:text-brand-700',
              ].join(' ')}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  setActiveCategory(category.id)
                  fetchProducts()
                }}
                className={[
                  'rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200',
                  activeCategory === category.id
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-brand-50 hover:text-brand-700',
                ].join(' ')}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <p className="text-sm font-medium text-slate-500">
              {visibleProducts.length}{' '}
              {visibleProducts.length === 1 ? 'listing' : 'listings'} found
            </p>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-500">
              Sort by
              <select
                value={sortBy}
                onChange={(event) => {
                  setSortBy(event.target.value)
                  fetchProducts()
                }}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 outline-none transition-colors duration-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {visibleProducts.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-slate-100 text-slate-400">
              <SearchIcon className="h-6 w-6" />
            </span>
            <h3 className="mt-5 text-lg font-bold text-slate-900">No listings match your search</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500">
              We could not find anything for
              {searchText && <span className="font-semibold text-slate-700"> &ldquo;{searchQuery}&rdquo;</span>}.
              Try a different keyword, pick another category, or clear the filters.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-700"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
