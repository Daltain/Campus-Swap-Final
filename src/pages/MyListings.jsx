import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { productService } from '../services/productService.js'
import { formatShortPrice } from '../utils/format.js'
import { conditionStyles } from '../data/products.js'

export default function MyListings() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadListings()
  }, [])

  async function loadListings() {
    setLoading(true)
    try {
      const { products: allProducts } = await productService.getProducts()
      const myProducts = allProducts.filter((p) => p.sellerId === user?.id)
      setProducts(myProducts)
    } catch (err) {
      setError('Unable to load your listings.')
    } finally {
      setLoading(false)
    }
  }

  async function markSold(id) {
    if (!user) return
    try {
      await productService.markProductSold(id, user.id)
      setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, status: 'sold' } : p)))
    } catch (err) {
      setError(err.message || 'Failed to mark as sold.')
    }
  }

  async function deleteListing(id) {
    if (!window.confirm('Are you sure you want to delete this listing?')) return
    if (!user) return
    try {
      await productService.deleteProduct(id, user.id)
      setProducts((prev) => prev.filter((p) => p.id !== id))
    } catch (err) {
      setError(err.message || 'Failed to delete listing.')
    }
  }

  if (loading) {
    return (
      <section className="bg-white py-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-slate-500">Loading your listings...</p>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              My listings
            </h1>
            <p className="text-sm text-slate-500">
              Manage your active and sold items.
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            {error}
          </div>
        )}

        {products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <p className="text-sm text-slate-500">You haven't listed any items yet.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-slate-200/70"
              >
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  {product.status === 'sold' && (
                    <span className="absolute left-3 top-3 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
                      Sold
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-bold leading-snug text-slate-900 group-hover:text-brand-700 transition-colors">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">{product.category}</p>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold text-brand-700">
                      {formatShortPrice(product.price)}
                    </span>
                  </div>
                  <p className={[
                    'mt-3 text-xs leading-relaxed',
                    product.status === 'sold' ? 'text-emerald-600' : 'text-slate-500',
                  ].join(' ')}>
                    {product.description}
                  </p>
                  <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-slate-100">
                    <span className={[
                      'text-xs font-semibold ring-1 px-2 py-0.5 rounded',
                      product.status === 'sold'
                        ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
                        : 'bg-sky-50 text-sky-700 ring-sky-200',
                    ].join(' ')}>
                      {product.status === 'sold' ? 'Sold' : 'Active'}
                    </span>
                    <span className="text-xs text-slate-400">{product.condition}</span>
                  </div>
                  <div className="mt-4 flex gap-2">
                    {product.status !== 'sold' && (
                      <button
                        type="button"
                        onClick={() => markSold(product.id)}
                        className="flex-1 rounded-xl bg-brand-600 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-700 transition-colors"
                      >
                        Mark as sold
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => deleteListing(product.id)}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-colors"
                    >
                      Delete
                    </button>
                    <Link
                      to={`/products/${product.id}`}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-brand-50 hover:text-brand-700 transition-colors"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
