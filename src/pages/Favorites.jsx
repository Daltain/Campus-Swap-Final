import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { favoritesService } from '../services/favoritesService.js'
import { productService } from '../services/productService.js'

export default function Favorites() {
  const { user } = useAuth()
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadFavorites()
  }, [])

  async function loadFavorites() {
    setLoading(true)
    if (!user) {
      setLoading(false)
      return
    }
    try {
      const data = await favoritesService.getFavorites(user.id)
      setFavorites(data)
    } catch (err) {
      setError('Unable to load your favorites.')
    } finally {
      setLoading(false)
    }
  }

  async function removeFavorite(productId) {
    if (!user) return
    try {
      await favoritesService.removeFavorite(user.id, productId)
      setFavorites((prev) => prev.filter((f) => f.id !== productId))
    } catch (err) {
      setError(err.message || 'Failed to remove from favorites.')
    }
  }

  if (loading) {
    return (
      <section className="bg-white py-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-slate-500">Loading your favorites...</p>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Saved items
          </h1>
          <p className="text-sm text-slate-500">
            Listings you&apos;ve marked as favorites.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            {error}
          </div>
        )}

        {favorites.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <p className="text-sm text-slate-500">No saved items yet.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {favorites.map((product) => (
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
                  <button
                    type="button"
                    onClick={() => removeFavorite(product.id)}
                    aria-label="Remove from favorites"
                    className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-rose-500 text-white transition-colors duration-200"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4.5 w-4.5">
                      <path d="M12 20s-7.5-4.3-7.5-9.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 3.1C19.5 15.7 12 20 12 20z" />
                    </svg>
                  </button>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-bold leading-snug text-slate-900 group-hover:text-brand-700 transition-colors">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">{product.category}</p>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold text-brand-700">
                      ৳{Math.round(product.price).toLocaleString('en-US')}
                    </span>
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
